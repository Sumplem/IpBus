package com.ipbus.api.ticket;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ipbus.api.ticket.dto.CheckInDto;
import com.ipbus.api.ticket.dto.CustomerTicket;
import com.ipbus.api.ticket.dto.TicketDto;
import lombok.AllArgsConstructor;
import org.modelmapper.ModelMapper;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

@RestController
@RequestMapping("/api/ticket")
@AllArgsConstructor
public class TicketController {

    private final TicketService ticketService;
    private final ModelMapper modelMapper;

    @PreAuthorize("isAuthenticated()")
    @GetMapping("/booked")
    public ResponseEntity<List<TicketDto>> getAllBookedticket(@AuthenticationPrincipal UserDetails user) {
        List<Ticket> tickets = ticketService.getByUser(user);
        return ResponseEntity
                .ok(tickets.stream().map(ticket -> modelMapper.map(ticket, TicketDto.class)).toList());
    }

    @PreAuthorize("hasRole('BUS_DRIVER') or hasRole('BUS_SUPPORTER') or hasRole('ADMIN')")
    @PostMapping("/checkin")
    public ResponseEntity<CustomerTicket> checkIn(@RequestBody CheckInDto request) {
        Ticket ticket = ticketService.checkInTicket(request.getTripId(), request.getCode());

        return ResponseEntity.ok(modelMapper.map(ticket, CustomerTicket.class));
    }

    @PreAuthorize("hasRole('BUS_DRIVER') or hasRole('BUS_SUPPORTER')")
    @GetMapping("/get_all_customer/{tripId}")
    public ResponseEntity<List<CustomerTicket>> getCustomers(@PathVariable Integer tripId) {
        List<Ticket> tickets = ticketService.getByTripId(tripId);
        return ResponseEntity
                .ok(tickets.stream().map(trip -> modelMapper.map(trip, CustomerTicket.class)).toList());
    }

}
