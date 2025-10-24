package com.ipbus.api.trip;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ipbus.api.bus.bus_seat.BusSeat;
import com.ipbus.api.ticket.TicketService;
import com.ipbus.api.trip.dto.TripDto;
import com.ipbus.api.trip.dto.TripPlanDto;
import com.ipbus.api.trip.dto.TripPlanRequestDto;
import com.ipbus.api.trip.dto.TripSearchDto;
import com.ipbus.api.trip.dto.TripTicketDto;

import lombok.AllArgsConstructor;

import java.time.LocalDate;
import java.util.List;

import org.modelmapper.ModelMapper;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

@RestController
@RequestMapping("/api/trip")
@AllArgsConstructor
public class TripController {
    private final TripService tripService;
    private final TripPlanningService tripPlanningService;
    private final TicketService ticketService;
    private final ModelMapper modelMapper;

    @GetMapping("")
    public ResponseEntity<Page<TripSearchDto>> searchBusTrips(
            @RequestParam(required = false) Integer startLocation,
            @RequestParam(required = false) Integer endLocation,
            @RequestParam(required = false) LocalDate dateStart,
            @RequestParam(required = false) LocalDate dateEnd,
            @RequestParam(required = false, defaultValue = "0") Integer page) {

        Pageable pageable = Pageable.ofSize(10).withPage(page);
        Page<Trip> busTrips = tripService.searchTrips(startLocation, endLocation, dateStart, dateEnd,
                pageable);

        return ResponseEntity
                .ok(busTrips.map(busTrip -> {
                    TripSearchDto trip = modelMapper.map(busTrip, TripSearchDto.class);
                    Integer numAvailableSeat = trip.getBusTypeCapacity()
                            - ticketService.getByTripId(busTrip.getId()).stream().reduce(0,
                                    (total, ticket) -> total
                                            + ticket.getSeats().size(),
                                    Integer::sum);
                    trip.setNumAvailableSeat(numAvailableSeat);
                    return trip;
                }));
    }

    @GetMapping("/{id}")
    public ResponseEntity<TripDto> getTrip(@PathVariable Integer id) {
        Trip trip = tripService.getTrip(id);
        TripDto tripDto = modelMapper.map(trip, TripDto.class);
        List<Integer> notAvailableSeatIds = ticketService.getByTripId(id).stream()
                .flatMap(ticket -> ticket.getSeats().stream().map(BusSeat::getId)).toList();
        tripDto.setNotAvialableSeats(notAvailableSeatIds);
        tripDto.setStartLocation(trip.getStartLocationJson());
        tripDto.setEndLocation(trip.getEndLocationJson());
        tripDto.setPickupLocations(trip.getPickupLocationsJson());
        tripDto.setDropoffLocations(trip.getDropoffLocationsJson());
        return ResponseEntity.ok(tripDto);
    }

    @PreAuthorize("hasRole('BUS_DRIVER') or hasRole('BUS_SUPPORTER')")
    @GetMapping("/moderate_trips")
    public ResponseEntity<List<TripTicketDto>> getModerateTrips(@AuthenticationPrincipal UserDetails user) {
        List<Trip> trips = tripService.getTripsByDriverOrSupporter(user);
        return ResponseEntity
                .ok(trips.stream().map(trip -> modelMapper.map(trip, TripTicketDto.class)).toList());
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping("/plan")
    public ResponseEntity<List<TripPlanDto>> postMethodName(@RequestBody TripPlanRequestDto plans) {
        List<Trip> trips = tripPlanningService.planAndSaveTripsForDateRange(plans.getRouteIds(),
                plans.getStartDate(),
                plans.getEndDate());
        return ResponseEntity.ok(trips.stream().map(trip -> modelMapper.map(trip, TripPlanDto.class))
                .toList());
    }

}
