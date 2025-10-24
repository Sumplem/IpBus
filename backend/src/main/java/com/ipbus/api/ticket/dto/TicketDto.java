package com.ipbus.api.ticket.dto;

import java.util.List;

import com.ipbus.api.bus.bus_seat.BusSeat;
import com.ipbus.api.location.snapshot.LocationSnapshot;
import com.ipbus.api.ticket.TicketState;
import com.ipbus.api.trip.dto.TripTicketDto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class TicketDto {
    private Integer id;

    private Double price;
    private TripTicketDto trip;

    private LocationSnapshot pickupLocation;
    private LocationSnapshot dropoffLocation;

    private List<BusSeat> seats;
    private TicketState state;
}
