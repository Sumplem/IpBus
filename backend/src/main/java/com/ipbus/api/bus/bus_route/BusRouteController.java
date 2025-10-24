package com.ipbus.api.bus.bus_route;

import com.ipbus.api.bus.dto.AddBusRouteRequest;
import com.ipbus.api.location.dto.AddLocationRequest;
import com.ipbus.api.schedule.schedule.Schedule;

import lombok.AllArgsConstructor;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;


@RestController
@RequestMapping("api/bus_route")
@AllArgsConstructor
public class BusRouteController {
    private final BusRouteService busRouteService;

    @GetMapping("/list")
    public ResponseEntity<Iterable<BusRoute>> listBusRoute(
            @RequestParam(required = false) Integer startLocation,
            @RequestParam(required = false) Integer endLocation) {
        return ResponseEntity.ok(busRouteService.listBusRoutes(startLocation, endLocation));
    }

    @GetMapping("/{id}")
    public ResponseEntity<BusRoute> getBusRoute(@PathVariable Integer id) {
        BusRoute busRoute = busRouteService.getById(id);
        return ResponseEntity.ok(busRoute);
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping("")
    public ResponseEntity<BusRoute> addBusRoute(@RequestBody AddBusRouteRequest busRoute) {
        BusRoute createdBusRoute = busRouteService.addBusRoute(busRoute.getStartLocationId(),
                busRoute.getEndLocationId(), busRoute.getPrice(), busRoute.getTravelTime());
        return ResponseEntity.ok(createdBusRoute);
    }

    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/{id}")
    public ResponseEntity<BusRoute> deleteBusRoute(@PathVariable Integer id) {
        BusRoute deletedBusRoute = busRouteService.deleteBusRoute(id);
        return ResponseEntity.ok(deletedBusRoute);
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping("/{id}/location")
    public ResponseEntity<BusRoute> addLocation(@PathVariable Integer id, @RequestBody AddLocationRequest request) {
        BusRoute busRoute = busRouteService.addLocationToBusRoute(id, request.getLocation(),
                request.getIsPickupLocation());
        return ResponseEntity.ok(busRoute);
    }

    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/{id}/location")
    public ResponseEntity<BusRoute> deleteLocation(@PathVariable Integer id, @RequestParam Integer locationId,
            @RequestParam Boolean isPickupLocation) {
        BusRoute busRoute = busRouteService.deleteLocationFromBusRoute(id, locationId, isPickupLocation);
        return ResponseEntity.ok(busRoute);
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping("/{id}/schedule")
    public ResponseEntity<BusRoute> addSchedule(@PathVariable Integer id, @RequestBody Schedule schedule) {
        BusRoute busRoute = busRouteService.addSchedule(id, schedule);
        return ResponseEntity.ok(busRoute);
    }

    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/{id}/schedule")
    public ResponseEntity<BusRoute> deleteSchedule(@PathVariable Integer id, @RequestParam Integer scheduleId) {
        BusRoute busRoute = busRouteService.deleteSchedule(id, scheduleId);
        return ResponseEntity.ok(busRoute);
    }
    
}
