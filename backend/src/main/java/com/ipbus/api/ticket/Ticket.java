package com.ipbus.api.ticket;

import java.util.List;

import com.ipbus.api.bus.bus_seat.BusSeat;
import com.ipbus.api.invoice.Invoice;
import com.ipbus.api.location.snapshot.LocationSnapshot;
import com.ipbus.api.location.snapshot.LocationSnapshotConverter;
import com.ipbus.api.trip.Trip;
import com.ipbus.api.user.UserEntity;

import jakarta.persistence.Column;
import jakarta.persistence.Convert;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.JoinTable;
import jakarta.persistence.ManyToMany;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Entity
@Table(name = "ticket")
public class Ticket {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(nullable = false)
    private Double price;

    @ManyToOne
    private UserEntity owner;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String email;

    @Column(nullable = false)
    private String phoneNumber;

    @ManyToOne
    @JoinColumn(nullable = false)
    private Trip trip;

    // @Column(nullable = false)
    @Convert(converter = LocationSnapshotConverter.class)
    private LocationSnapshot pickupLocation;

    // @Column(nullable = false)
    @Convert(converter = LocationSnapshotConverter.class)
    private LocationSnapshot dropoffLocation;

    @ManyToMany
    @JoinTable
    private List<BusSeat> seats;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private TicketState state;

    @OneToOne
    private Invoice invoice;
}
