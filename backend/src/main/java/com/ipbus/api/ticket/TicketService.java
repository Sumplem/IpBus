package com.ipbus.api.ticket;

import java.util.Collections;
import java.util.List;

import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

import com.ipbus.api.bus.bus_seat.BusSeat;
import com.ipbus.api.location.snapshot.LocationSnapshot;
import com.ipbus.api.trip.Trip;
import com.ipbus.api.trip.TripService;

import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class TicketService {
    private final TicketRepository ticketRepository;
    private final TripService tripService;

    // public List<Integer> getAllBusSeatIdByTripId(Integer tripId) {
    // return ticketRepository.findByTripIdAndStateNot(tripId,
    // TicketState.CANCEL).stream()
    // .map((ticket) -> ticket.getSeat().getId()).toList();
    // }

    public List<Ticket> getByTripId(Integer tripId) {
        return ticketRepository.findByTripIdAndStateNot(tripId, TicketState.CANCEL);
    }

    public Ticket getByIdAndOwner(Integer id, Integer ownerId) {
        return ticketRepository.findByIdAndOwnerId(id, ownerId)
                .orElseThrow(() -> new IllegalArgumentException("Không tìm thấy vé xe!"));
    }

    public Ticket prepareTicket(Integer tripId, String name, String email, String phoneNumber,
            LocationSnapshot pickupLocation,
            LocationSnapshot dropoffLocation, List<Integer> seatIds) {
        Trip trip = tripService.getTrip(tripId);
        List<BusSeat> seats = seatIds.stream()
                .map(seatId -> trip.getBus().getType().getBusSeats().stream().filter((e) -> e.getId().equals(seatId))
                        .findFirst().orElseThrow(() -> new IllegalArgumentException("Không tìm thấy ghế!")))
                .toList();
        Ticket ticket = new Ticket();
        ticket.setTrip(trip);
        ticket.setPrice(trip.getPrice() * seatIds.size());
        ticket.setName(name);
        ticket.setEmail(email);
        ticket.setPhoneNumber(phoneNumber);
        ticket.setPickupLocation(pickupLocation);
        ticket.setDropoffLocation(dropoffLocation);
        ticket.setSeats(seats);
        ticket.setState(TicketState.PLANNED);
        return ticket;
    }

    public Ticket save(Ticket tickets) {
        if (tickets == null) {
            return null;
        }
        return ticketRepository.save(tickets);
    }

    public Ticket getByToken(String token) {
        return ticketRepository.findByInvoiceToken(token)
                .orElseThrow(() -> new IllegalArgumentException("Không tìm thấy vé xe!"));
    }

    public List<Ticket> saveAll(List<Ticket> tickets) {
        if (tickets == null || tickets.isEmpty()) {
            return Collections.emptyList();
        }
        return ticketRepository.saveAll(tickets);
    }

    public Ticket setStateByInvoiceId(Integer id, TicketState state) {
        Ticket ticket = ticketRepository.findByInvoiceId(id)
                .orElseThrow(() -> new IllegalArgumentException("Không tìm thấy vé xe!"));
        ticket.setState(state);
        return ticketRepository.save(ticket);
    }

    public List<Ticket> getByUser(UserDetails user) {
        if (user == null) {
            throw new IllegalArgumentException("Phải đăng nhập để xem danh sách vé xe đã đặt!");
        }
        // return ticketRepository.findByOwnerUsername(user.getUsername());
        return ticketRepository.findByOwnerUsernameAndStateNotOrderByIdDesc(user.getUsername(), TicketState.PLANNED);
    }

    public Ticket checkInTicket(Integer tripId, String ticketCode) {
        Ticket ticket = getByToken(ticketCode);
        if (!ticket.getTrip().getId().equals(tripId)) {
            throw new IllegalArgumentException("Vé không thuộc chuyến xe này!");
        }

        TicketState state = ticket.getState();
        switch (state) {
            case PAID -> {
                ticket.setState(TicketState.CHECKIN);
                return ticketRepository.save(ticket);
            }
            case CANCEL -> throw new IllegalArgumentException("Vé xe này đã bị hủy!");
            case CHECKIN -> throw new IllegalArgumentException("Vé xe đã check in!");
            default -> throw new IllegalArgumentException("Vé không hợp lệ!");
        }
    }
}
