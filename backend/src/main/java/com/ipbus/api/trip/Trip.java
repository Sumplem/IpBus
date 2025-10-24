package com.ipbus.api.trip;

import java.time.Duration;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;

import com.ipbus.api.bus.bus.Bus;
import com.ipbus.api.bus.bus_route.BusRoute;
import com.ipbus.api.location.snapshot.LocationSnapshot;
import com.ipbus.api.location.snapshot.LocationSnapshotConverter;
import com.ipbus.api.location.snapshot.LocationSnapshotListConverter;
import com.ipbus.api.user.UserEntity;

import jakarta.persistence.Column;
import jakarta.persistence.Convert;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.Lob;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Entity
@Table(name = "trip")
public class Trip {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(nullable = false)
    private LocalDate date;
    @Column(nullable = false)
    private LocalTime time;
    @Column(nullable = false)
    private Duration travelTime;

    private Double price;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "route_id", nullable = true)
    private BusRoute busRoute;

    @Convert(converter = LocationSnapshotConverter.class)
    private LocationSnapshot startLocationJson;
    @Convert(converter = LocationSnapshotConverter.class)
    private LocationSnapshot endLocationJson;

    @Lob
    @Convert(converter = LocationSnapshotListConverter.class)
    private List<LocationSnapshot> pickupLocationsJson;

    @Lob
    @Convert(converter = LocationSnapshotListConverter.class)
    private List<LocationSnapshot> dropoffLocationsJson;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "driver_id", nullable = false)
    private UserEntity busDriver;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "supporter_id", nullable = false)
    private UserEntity busSupporter;

    @ManyToOne
    @JoinColumn(name = "bus_id", nullable = false)
    private Bus bus;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private TripState state;

    public LocalDateTime getStartTime() {
        return LocalDateTime.of(date, time);
    }

    public LocalDateTime getEndTime() {
        return LocalDateTime.of(date, time).plus(travelTime);
    }
}
