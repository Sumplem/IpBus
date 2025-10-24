package com.ipbus.api.trip.dto;

import java.time.Duration;
import java.time.LocalDateTime;
import java.util.List;

import com.ipbus.api.bus.bus.Bus;
import com.ipbus.api.location.snapshot.LocationSnapshot;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class TripDto {
    private Integer id;
    private LocalDateTime startTime;
    private LocalDateTime endTime;
    private Duration travelTime;
    private Double price;
    private LocationSnapshot startLocation;
    private LocationSnapshot endLocation;
    private List<LocationSnapshot> pickupLocations;
    private List<LocationSnapshot> dropoffLocations;
    private Bus bus;
    private List<Integer> notAvialableSeats;
}
