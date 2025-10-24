package com.ipbus.api.location.dto;

import com.ipbus.api.location.Location;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class AddLocationRequest {
    private Boolean isPickupLocation;
    private Location location;
}