package com.ipbus.api.bus.dto;

import java.time.Duration;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class AddBusRouteRequest {
    private Integer startLocationId;
    private Integer endLocationId;
    private Double price;
    private Duration travelTime;
}
