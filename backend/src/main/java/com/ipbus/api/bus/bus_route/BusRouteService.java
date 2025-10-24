package com.ipbus.api.bus.bus_route;

import com.ipbus.api.location.Location;
import com.ipbus.api.location.LocationService;
import com.ipbus.api.schedule.schedule.Schedule;
import com.querydsl.core.BooleanBuilder;

import lombok.AllArgsConstructor;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.util.Optional;

@Service
@AllArgsConstructor
public class BusRouteService {
    private final BusRouteRepository busRouteRepository;
    private final LocationService locationService;

    public Iterable<BusRoute> listBusRoutes(Integer startLocation, Integer endLocation) {
        QBusRoute qBusRoute = QBusRoute.busRoute;
        BooleanBuilder booleanBuilder = new BooleanBuilder();

        if (startLocation != null) {
            booleanBuilder.and(qBusRoute.startLocation.id.eq(startLocation));
        }

        if (endLocation != null) {
            booleanBuilder.and(qBusRoute.endLocation.id.eq(endLocation));
        }

        return busRouteRepository.findAll(booleanBuilder);
    }

    public BusRoute getById(Integer id) {
        return busRouteRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Không tìm thấy tuyến xe!"));
    }

    public BusRoute addBusRoute(Integer startLocationId, Integer endLocationId, Double price, Duration travelTime) {
        Optional<BusRoute> existingBusRoute = busRouteRepository
                .findByStartLocationIdAndEndLocationId(startLocationId, endLocationId);

        if (existingBusRoute.isPresent())
            throw new IllegalArgumentException("Tuyến xe đã tồn tại!");

        Location startLocation = null;
        Location endLocation = null;

        try {
            startLocation = locationService.getById(startLocationId);
        } catch (Exception e) {
            throw new IllegalArgumentException("Không tìm thấy địa điểm bắt đầu!");
        }

        try {
            endLocation = locationService.getById(endLocationId);
        } catch (Exception e) {
            throw new IllegalArgumentException("Không tìm thấy địa điểm kết thúc!");
        }

        BusRoute busRoute = new BusRoute();
        busRoute.setStartLocation(startLocation);
        busRoute.setEndLocation(endLocation);
        busRoute.setPrice(price);
        busRoute.setTravelTime(travelTime);

        return busRouteRepository.save(busRoute);
    }

    public BusRoute deleteBusRoute(Integer id) {
        BusRoute busRoute = getById(id);
        try {
            busRouteRepository.delete(busRoute);
        } catch (DataIntegrityViolationException e) {
            throw new IllegalArgumentException("Không thể xóa tuyến xe vì có liên kết với các chuyến đi!");
        } catch (Exception e) {
            throw new IllegalArgumentException("Lỗi khi xóa tuyến xe!");
        }
        return busRoute;
    }

    public BusRoute addLocationToBusRoute(Integer id, Location location, Boolean isPickupLocation) {
        BusRoute busRoute = getById(id);
        location.setIsMainLocation(false);
        busRoute.addLocation(location, isPickupLocation);

        return busRouteRepository.save(busRoute);
    }

    public BusRoute deleteLocationFromBusRoute(Integer id, Integer locationId, Boolean isPickupLocation) {
        BusRoute busRoute = getById(id);
        if (busRoute.deleteLocation(locationId, isPickupLocation)) {
            locationService.deleteLocation(locationId);
        }

        return busRouteRepository.save(busRoute);
    }

    public BusRoute addSchedule(Integer id, Schedule schedule) {
        BusRoute busRoute = getById(id);
        busRoute.addSchedule(schedule);

        return busRouteRepository.save(busRoute);
    }

    public BusRoute deleteSchedule(Integer id, Integer scheduleId) {
        BusRoute busRoute = getById(id);
        busRoute.deleteSchedule(scheduleId);

        return busRouteRepository.save(busRoute);
    }

}