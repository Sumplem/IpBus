package com.ipbus.api.payment.dto;

import java.util.List;

import com.ipbus.api.location.snapshot.LocationSnapshot;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class BookingDto {
    @NotNull
    private Integer tripId;
    @NotNull
    private String name;
    @NotNull
    @Email
    private String email;
    @NotNull
    private String phoneNumber;
    @NotNull
    private LocationSnapshot startLocation;
    @NotNull
    private LocationSnapshot endLocation;
    @NotNull
    private List<Integer> seatIds;
}
