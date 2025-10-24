package com.ipbus.api.trip;

import com.ipbus.api.bus.bus.Bus;
import com.ipbus.api.bus.bus_route.BusRoute;
import com.ipbus.api.location.snapshot.LocationSnapshot;
import com.ipbus.api.user.UserEntity;
import com.ipbus.api.user.UserEntityService;
import com.querydsl.core.BooleanBuilder;
import lombok.AllArgsConstructor;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

@Service
@AllArgsConstructor
public class TripService {

    private final TripRepository tripRepository;
    private final UserEntityService userEntityService;

    public Trip getTrip(Integer id) {
        return tripRepository.findById(id).orElseThrow(() -> new IllegalArgumentException("Không tìm thấy chuyến xe!"));
    }

    public Page<Trip> searchTrips(Integer startLocation, Integer endLocation, LocalDate dateStart, LocalDate dateEnd,
            Pageable pageable) {
        QTrip qBusTrip = QTrip.trip;
        BooleanBuilder booleanBuilder = new BooleanBuilder();

        if (startLocation != null) {
            booleanBuilder.and(qBusTrip.busRoute.startLocation.id.eq(startLocation));
        }
        if (endLocation != null) {
            booleanBuilder.and(qBusTrip.busRoute.endLocation.id.eq(endLocation));
        }
        if (dateStart != null && dateEnd != null) {
            booleanBuilder.and(qBusTrip.date.between(dateStart, dateEnd));
        }

        return tripRepository.findAll(booleanBuilder, pageable);
    }

    public List<Trip> getTripsByBusId(Integer busId) {
        return tripRepository.findByBusId(busId);
    }

    public List<Trip> getTripsByDriverOrSupporter(UserDetails userDetails) {
        UserEntity user = userEntityService.getUserByUsername(userDetails.getUsername());
        if (user.getRole().getName().equals("BUS_DRIVER")) {
            return tripRepository.findByBusDriverId(user.getId());
        } else if (user.getRole().getName().equals("BUS_SUPPORTER")) {
            return tripRepository.findByBusSupporterId(user.getId());
        }
        throw new IllegalArgumentException("Phải là tài xế hoặc phụ xe!");
    }

    public Trip prepareTrip(BusRoute route, LocalDate departureDate, LocalTime departureTime, UserEntity driver,
            UserEntity supporter, Bus bus) {
        Trip trip = new Trip();
        trip.setBusRoute(route);

        LocationSnapshot startSnap = new LocationSnapshot();
        startSnap.setName(route.getStartLocation().getName());
        startSnap.setLat(route.getStartLocation().getLat());
        startSnap.setLng(route.getStartLocation().getLng());
        startSnap.setAddress(route.getStartLocation().getAddress());

        LocationSnapshot endSnap = new LocationSnapshot();
        endSnap.setName(route.getEndLocation().getName());
        endSnap.setLat(route.getEndLocation().getLat());
        endSnap.setLng(route.getEndLocation().getLng());
        endSnap.setAddress(route.getEndLocation().getAddress());

        trip.setStartLocationJson(startSnap);
        trip.setEndLocationJson(endSnap);

        List<LocationSnapshot> pickupSnapshots = route.getPickupLocations().stream()
                .map(loc -> {
                    LocationSnapshot snap = new LocationSnapshot();
                    snap.setName(loc.getName());
                    snap.setLat(loc.getLat());
                    snap.setLng(loc.getLng());
                    snap.setAddress(loc.getAddress());
                    return snap;
                }).collect(Collectors.toList());

        List<LocationSnapshot> dropoffSnapshots = route.getDropoffLocations().stream()
                .map(loc -> {
                    LocationSnapshot snap = new LocationSnapshot();
                    snap.setName(loc.getName());
                    snap.setLat(loc.getLat());
                    snap.setLng(loc.getLng());
                    snap.setAddress(loc.getAddress());
                    return snap;
                }).collect(Collectors.toList());

        trip.setPickupLocationsJson(pickupSnapshots);
        trip.setDropoffLocationsJson(dropoffSnapshots);

        trip.setTravelTime(route.getTravelTime());
        trip.setPrice(route.getPrice());
        trip.setTime(departureTime);
        trip.setDate(departureDate);

        trip.setBusDriver(driver);
        trip.setBusSupporter(supporter);
        trip.setBus(bus);

        trip.setState(TripState.PLANNED);

        return trip;
    }

    public List<Trip> saveAllTrips(List<Trip> trips) {
        if (trips == null || trips.isEmpty()) {
            return Collections.emptyList();
        }
        return tripRepository.saveAll(trips);
    }

}