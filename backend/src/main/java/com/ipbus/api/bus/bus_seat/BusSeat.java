package com.ipbus.api.bus.bus_seat;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.ipbus.api.bus.bus_type.BusType;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;

@Setter
@Getter
@Entity
@Table(name = "bus_seat")
public class BusSeat {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @ManyToOne
    @JsonIgnore
    @JoinColumn(name = "bus_type_id", nullable = false)
    private BusType type;

    private Integer number;
    private String name;
}
