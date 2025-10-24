package com.ipbus.api.ticket.dto;

import java.util.List;

import com.ipbus.api.bus.bus_seat.BusSeat;
import com.ipbus.api.location.snapshot.LocationSnapshot;
import com.ipbus.api.ticket.TicketState;

import lombok.Getter;
import lombok.Setter;

@Setter
@Getter
public class CustomerTicket {
    private Integer id;

    private Double price;

    private String name;
    private String email;
    private String phoneNumber;

    private LocationSnapshot pickupLocation;
    private LocationSnapshot dropoffLocation;

    private List<BusSeat> seats;
    private TicketState state;
}
