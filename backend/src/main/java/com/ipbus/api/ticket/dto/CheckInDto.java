package com.ipbus.api.ticket.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CheckInDto {
    private Integer tripId;
    private String code;
}
