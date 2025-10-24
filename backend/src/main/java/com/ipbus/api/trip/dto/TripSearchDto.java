package com.ipbus.api.trip.dto;

import java.time.Duration;
import java.time.LocalDateTime;

import com.ipbus.api.location.snapshot.LocationSnapshot;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class TripSearchDto {
    private Integer id;
    private LocalDateTime startTime;
    private LocalDateTime endTime;
    private Duration travelTime;
    private Double price;
    private LocationSnapshot startLocation;
    private LocationSnapshot endLocation;
    private String busTypeName;
    private Integer busTypeCapacity;
    private Integer numAvailableSeat;
}
