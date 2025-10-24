package com.ipbus.api.bus.bus_type;

import java.util.ArrayList;
import java.util.List;

import com.ipbus.api.bus.bus_seat.BusSeat;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;

@Setter
@Getter
@Entity
@Table(name = "bus_type")
public class BusType {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    private String name;
    private Integer capacity;

    @OneToMany(mappedBy = "type", cascade = CascadeType.ALL ,fetch = FetchType.LAZY)
    private List<BusSeat> busSeats;

    public BusType addBusSeats(List<BusSeat> busSeats) {
        if (busSeats == null) {
            this.busSeats = new ArrayList<>();
        }
        this.busSeats.addAll(busSeats);
        return this;
    }
}
