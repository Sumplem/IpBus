package com.ipbus.api.schedule.schedule;

import java.time.LocalDate;

import org.springframework.stereotype.Service;

import com.ipbus.api.schedule.schedule_detail.ScheduleDetail;

import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class ScheduleService {
    private final ScheduleRepository scheduleRepository;

    public Schedule getById(Integer id) {
        return scheduleRepository.findById(id).orElseThrow(() -> new IllegalArgumentException("Không tìm thấy lịch"));
    }

    public Schedule addDetail(Integer id, ScheduleDetail detail) {
        Schedule schedule = getById(id);
        schedule.addDetail(detail);
        return scheduleRepository.save(schedule);
    }

    public Schedule deleteDetail(Integer id, Integer detailId) {
        Schedule schedule = getById(id);
        schedule.deleteDetail(detailId);
        return scheduleRepository.save(schedule);
    }

    public Schedule changeDaysInWeek(Integer id, Integer daysInWeek) {
        Schedule schedule = getById(id);
        schedule.setDaysInWeek(daysInWeek);
        return scheduleRepository.save(schedule);
    }

    public Boolean isScheduleActiveOnDate(Schedule schedule, LocalDate date) {
        if (schedule == null || date == null) {
            return false;
        }
        // Monday=1 -> bit 0, Sunday=7 -> bit 6
        final int dayOfWeekBit = 1 << (date.getDayOfWeek().getValue() - 1);
        return (schedule.getDaysInWeek() & dayOfWeekBit) != 0;
    }

}
