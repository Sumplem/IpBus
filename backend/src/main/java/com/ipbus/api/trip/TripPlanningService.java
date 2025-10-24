package com.ipbus.api.trip;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.ipbus.api.bus.bus.Bus;
import com.ipbus.api.bus.bus.BusService;
import com.ipbus.api.bus.bus_route.BusRoute;
import com.ipbus.api.bus.bus_route.BusRouteService;
import com.ipbus.api.schedule.schedule.Schedule;
import com.ipbus.api.schedule.schedule.ScheduleService;
import com.ipbus.api.schedule.schedule_detail.ScheduleDetail;
import com.ipbus.api.user.UserEntity;
import com.ipbus.api.user.UserEntityService;

import java.time.*;
import java.util.*;

@Service
@AllArgsConstructor
@Slf4j
public class TripPlanningService {

    // --- Inject các Service phụ thuộc ---
    private final BusRouteService busRouteService;
    private final UserEntityService userEntityService;
    private final BusService busService;
    private final ScheduleService scheduleService;
    // --- Inject Repository để lưu trữ ---
    private final TripService tripService;

    private static final Duration MINIMUM_BREAK_TIME = Duration.ofMinutes(30);

    @Data
    private static class AssignmentSlot {
        private LocalDateTime startTime;
        private LocalDateTime endTime;

        public AssignmentSlot(LocalDateTime start, LocalDateTime end) {
            this.startTime = start;
            this.endTime = end;
        }

        // Kiểm tra xem một khoảng thời gian mới có chồng lấn với slot này không
        public boolean overlaps(LocalDateTime newStart, LocalDateTime newEnd) {
            // newStart < endTime AND newEnd > startTime
            return newStart.isBefore(this.endTime) && newEnd.isAfter(this.startTime);
        }
    }

    @Transactional
    public List<Trip> planAndSaveTripsForDateRange(List<Integer> routeIds, LocalDate startDate, LocalDate endDate) {
        List<Trip> allPlannedTrips = new ArrayList<>();

        // --- Lấy dữ liệu ban đầu ---
        List<UserEntity> potentialDrivers = userEntityService.getBusDrivers();
        List<UserEntity> potentialSupporters = userEntityService.getBusSupporters();
        List<Bus> potentialBuses = busService.getBuses();

        // --- Kiểm tra điều kiện tiên quyết ---
        if (potentialDrivers.isEmpty()) {
            log.error("Không có tài xế nào hợp lệ. Không thể lập kế hoạch.");
            return Collections.emptyList();
        }
        if (potentialBuses.isEmpty()) {
            log.error("Không có xe buýt nào hợp lệ. Không thể lập kế hoạch.");
            return Collections.emptyList();
        }
        if (potentialSupporters.isEmpty()) {
            log.warn("Không có phụ xe nào hợp lệ. Các chuyến đi sẽ không có phụ xe.");
            return Collections.emptyList();
        }

        // --- Khởi tạo trackers ---
        Map<Integer, List<AssignmentSlot>> staffAssignmentTracker = new HashMap<>();
        Map<Integer, List<AssignmentSlot>> busAssignmentTracker = new HashMap<>();

        // --- Vòng lặp qua các ngày ---
        for (LocalDate currentDate = startDate; !currentDate.isAfter(endDate); currentDate = currentDate.plusDays(1)) {
            log.info("Lập kế hoạch cho ngày: {}", currentDate);
            List<Trip> dailyTrips = planTripsForSingleDay(
                    currentDate,
                    routeIds,
                    potentialDrivers,
                    potentialSupporters,
                    potentialBuses,
                    staffAssignmentTracker,
                    busAssignmentTracker);
            allPlannedTrips.addAll(dailyTrips);
        }

        log.info("Hoàn tất lập kế hoạch. Chuẩn bị lưu {} chuyến đi.", allPlannedTrips.size());
        return tripService.saveAllTrips(allPlannedTrips);
        // return allPlannedTrips;
    }

    /**
     * Lập kế hoạch chi tiết cho một ngày duy nhất.
     * Tạo ra danh sách các đối tượng Trip (chưa lưu).
     */
    private List<Trip> planTripsForSingleDay(LocalDate currentDate,
            List<Integer> routeIds,
            List<UserEntity> potentialDrivers,
            List<UserEntity> potentialSupporters,
            List<Bus> potentialBuses,
            Map<Integer, List<AssignmentSlot>> staffAssignmentTracker,
            Map<Integer, List<AssignmentSlot>> busAssignmentTracker) {

        List<Trip> dailyPlannedTrips = new ArrayList<>();

        for (Integer routeId : routeIds) {
            BusRoute busRoute = busRouteService.getById(routeId);

            for (Schedule schedule : busRoute.getSchedules()) {
                if (!scheduleService.isScheduleActiveOnDate(schedule, currentDate))
                    continue;
                for (ScheduleDetail detail : schedule.getScheduleDetails()) {
                    // ... (lấy departureTime, travelTime, tính tripStartTime, tripEndTime như
                    // trước) ...
                    LocalTime departureTime = detail.getDepartureTime();
                    Duration travelTime = busRoute.getTravelTime();
                    if (travelTime == null) {
                        log.warn("Bỏ qua ScheduleDetail ID {} của Route ID {} vì thiếu travelTime.", detail.getId(),
                                routeId);
                        continue;
                    }
                    LocalDateTime tripStartTime = LocalDateTime.of(currentDate, departureTime);
                    LocalDateTime tripEndTime = tripStartTime.plus(travelTime);

                    for (int i = 0; i < detail.getTripNumber(); i++) {
                        // --- Tìm kiếm nhân sự & xe ---
                        UserEntity assignedDriver = findAvailableStaffMember(
                                potentialDrivers, staffAssignmentTracker, tripStartTime, tripEndTime,
                                MINIMUM_BREAK_TIME);
                        UserEntity assignedSupporter = potentialSupporters.isEmpty() ? null
                                : findAvailableStaffMember(
                                        potentialSupporters, staffAssignmentTracker, tripStartTime, tripEndTime,
                                        MINIMUM_BREAK_TIME);
                        Bus assignedBus = findAvailableBus(
                                potentialBuses, busAssignmentTracker, tripStartTime, tripEndTime);

                        // --- Kiểm tra kết quả tìm kiếm ---
                        if (assignedDriver == null) {
                            log.warn("Không tìm thấy TÀI XẾ phù hợp cho chuyến [Route: {}, Time: {}]. Bỏ qua tạo Trip.",
                                    routeId, tripStartTime);
                            continue;
                        }
                        if (assignedBus == null) {
                            log.warn(
                                    "Không tìm thấy XE BUÝT phù hợp cho chuyến [Route: {}, Time: {}]. Bỏ qua tạo Trip.",
                                    routeId, tripStartTime);
                            continue;
                        }
                        if (assignedSupporter == null && !potentialSupporters.isEmpty()) {
                            log.warn(
                                    "Không tìm thấy PHỤ XE phù hợp cho chuyến [Route: {}, Time: {}]. Trip sẽ không có phụ xe.",
                                    routeId, tripStartTime);
                            continue;
                        }

                        Trip newTrip = tripService.prepareTrip(busRoute,
                                currentDate, departureTime,
                                assignedDriver, assignedSupporter, assignedBus);
                        dailyPlannedTrips.add(newTrip);

                        // --- Cập nhật trackers ---
                        AssignmentSlot newSlot = new AssignmentSlot(tripStartTime, tripEndTime);
                        staffAssignmentTracker.computeIfAbsent(assignedDriver.getId(), k -> new ArrayList<>())
                                .add(newSlot);
                        if (assignedSupporter != null) {
                            staffAssignmentTracker.computeIfAbsent(assignedSupporter.getId(), k -> new ArrayList<>())
                                    .add(newSlot);
                        }
                        busAssignmentTracker.computeIfAbsent(assignedBus.getId(), k -> new ArrayList<>()).add(newSlot);
                    }
                }
            }
        }
        return dailyPlannedTrips;
    }

    private UserEntity findAvailableStaffMember(List<UserEntity> candidates,
            Map<Integer, List<AssignmentSlot>> assignmentTracker,
            LocalDateTime newTripStart,
            LocalDateTime newTripEnd,
            Duration minimumBreak) {
        UserEntity bestCandidate = null;
        LocalDateTime earliestAvailableTime = LocalDateTime.MAX;

        for (UserEntity candidate : candidates) {
            // ID của user làm key trong tracker
            List<AssignmentSlot> assignedSlots = assignmentTracker.getOrDefault(candidate.getId(),
                    Collections.emptyList());
            boolean isOverlapping = false;
            LocalDateTime lastTripEnd = LocalDateTime.MIN;

            for (AssignmentSlot slot : assignedSlots) {
                if (slot.overlaps(newTripStart, newTripEnd.plus(minimumBreak))) {
                    isOverlapping = true;
                    break;
                }
                if (slot.getEndTime().isAfter(lastTripEnd)) {
                    lastTripEnd = slot.getEndTime();
                }
            }

            if (!isOverlapping) {
                if (assignedSlots.isEmpty()) {
                    return candidate;
                }
                LocalDateTime candidateAvailableTime = lastTripEnd.plus(minimumBreak);
                if (candidateAvailableTime.isBefore(earliestAvailableTime)) {
                    earliestAvailableTime = candidateAvailableTime;
                    bestCandidate = candidate;
                }
            }
        }
        return bestCandidate;
    }

    private Bus findAvailableBus(List<Bus> candidates,
            Map<Integer, List<AssignmentSlot>> assignmentTracker,
            LocalDateTime newTripStart,
            LocalDateTime newTripEnd) {

        Bus bestCandidate = null;
        LocalDateTime earliestAvailableTime = LocalDateTime.MAX;

        for (Bus candidate : candidates) {
            List<AssignmentSlot> assignedSlots = assignmentTracker.getOrDefault(candidate.getId(),
                    Collections.emptyList());
            boolean isOverlapping = false;
            LocalDateTime lastTripEnd = LocalDateTime.MIN;

            for (AssignmentSlot slot : assignedSlots) {
                if (slot.overlaps(newTripStart, newTripEnd) ||
                        (newTripStart.isBefore(slot.getEndTime())
                                && newTripStart.isAfter(slot.getEndTime()))
                        ||
                        (newTripEnd.isAfter(slot.getStartTime())
                                && newTripEnd.isBefore(slot.getStartTime()))) {
                    isOverlapping = true;
                    break;
                }
                if (slot.getEndTime().isAfter(lastTripEnd)) {
                    lastTripEnd = slot.getEndTime();
                }
            }

            if (!isOverlapping) {
                if (assignedSlots.isEmpty()) {
                    return candidate;
                }
                LocalDateTime candidateAvailableTime = lastTripEnd;
                if (candidateAvailableTime.isBefore(earliestAvailableTime)) {
                    earliestAvailableTime = candidateAvailableTime;
                    bestCandidate = candidate;
                }
            }
        }
        return bestCandidate;
    }

}