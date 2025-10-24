package com.ipbus.api.location.snapshot;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class LocationSnapshot {
    private String name;
    private Double lat;
    private Double lng;
    private String address;
}
