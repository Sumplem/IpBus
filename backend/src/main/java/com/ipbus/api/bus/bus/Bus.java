package com.ipbus.api.bus.bus;

import com.ipbus.api.bus.bus_type.BusType;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Entity
@Table(name = "bus")
public class Bus {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(unique = true, nullable = false)
    private String plateNumber;

    @Column(columnDefinition = "DOUBLE DEFAULT 0.0", nullable = false)
    private Double lat;
    @Column(columnDefinition = "DOUBLE DEFAULT 0.0", nullable = false)
    private Double lng;

    @ManyToOne
    @JoinColumn(name = "bus_type_id", nullable = false)
    private BusType type;

    @Column(columnDefinition = "BOOLEAN DEFAULT TRUE", nullable = false)
    private Boolean isActive;
}
