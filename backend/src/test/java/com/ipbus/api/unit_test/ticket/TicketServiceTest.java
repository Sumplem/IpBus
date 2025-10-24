package com.ipbus.api.unit_test.ticket;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

import java.util.List;
import java.util.Optional;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import com.ipbus.api.ticket.Ticket;
import com.ipbus.api.ticket.TicketRepository;
import com.ipbus.api.ticket.TicketService;
import com.ipbus.api.trip.TripService;

@ExtendWith(MockitoExtension.class)
public class TicketServiceTest {

    @Mock
    private TicketRepository ticketRepository;

    @Mock
    private TripService tripService;

    @InjectMocks
    private TicketService ticketService;

    @Test
    void getByTripId_returnsTickets() {
        // Arrange
        Integer tripId = 1;
        List<Ticket> tickets = List.of(new Ticket(), new Ticket());
        when(ticketRepository.findByTripIdAndStateNot(eq(tripId), any())).thenReturn(tickets);

        // Act
        List<Ticket> result = ticketService.getByTripId(tripId);

        // Assert
        assertEquals(2, result.size());
    }

    @Test
    void getByIdAndOwner_ticketExists_returnsTicket() {
        // Arrange
        Integer ticketId = 1;
        Integer ownerId = 1;
        Ticket ticket = new Ticket();
        ticket.setId(ticketId);
        when(ticketRepository.findByIdAndOwnerId(ticketId, ownerId)).thenReturn(Optional.of(ticket));

        // Act
        Ticket result = ticketService.getByIdAndOwner(ticketId, ownerId);

        // Assert
        assertEquals(ticketId, result.getId());
    }

    @Test
    void getByIdAndOwner_ticketNotFound_throwsException() {
        // Arrange
        when(ticketRepository.findByIdAndOwnerId(anyInt(), anyInt())).thenReturn(Optional.empty());

        // Act & Assert
        assertThrows(IllegalArgumentException.class, () -> ticketService.getByIdAndOwner(99, 1));
    }
}