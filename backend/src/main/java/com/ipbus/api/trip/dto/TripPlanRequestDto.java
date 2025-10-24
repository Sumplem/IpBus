package com.ipbus.api.trip.dto;

import java.time.LocalDate;
import java.util.List;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class TripPlanRequestDto {
    private List<Integer> routeIds;
    private LocalDate startDate;
    private LocalDate endDate;
}
