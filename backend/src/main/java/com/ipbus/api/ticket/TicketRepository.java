package com.ipbus.api.ticket;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

public interface TicketRepository extends JpaRepository<Ticket, Integer> {
    List<Ticket> findByTripIdAndStateNot(Integer tripId, TicketState state);

    Optional<Ticket> findByInvoiceId(Integer invoiceId);

    List<Ticket> findByOwnerUsername(String username);

    List<Ticket> findByOwnerUsernameAndStateNotOrderByIdDesc(String username, TicketState state);

    Optional<Ticket> findByIdAndOwnerId(Integer id, Integer ownerId);

    Optional<Ticket> findByInvoiceToken(String token);

    Boolean existsByTripIdAndSeatsId(Integer tripId, Integer seatId);
}
