package com.ipbus.api.bus.bus_route;

import java.time.Duration;
import java.util.ArrayList;
import java.util.List;

import com.ipbus.api.location.Location;
import com.ipbus.api.schedule.schedule.Schedule;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.JoinTable;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.ManyToMany;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Entity
@Table(name = "bus_route")
public class BusRoute {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    private Duration travelTime;
    private Double price;
    @ManyToOne
    @JoinColumn(name = "start_location_id", nullable = false)
    private Location startLocation;

    @ManyToOne
    @JoinColumn(name = "end_location_id", nullable = false)
    private Location endLocation;

    @ManyToMany(fetch = FetchType.LAZY, cascade = CascadeType.ALL)
    @JoinTable(name = "bus_route_pickup_locations", joinColumns = @JoinColumn(name = "bus_route_id"), inverseJoinColumns = @JoinColumn(name = "location_id"))
    private List<Location> pickupLocations;

    @ManyToMany(fetch = FetchType.LAZY, cascade = CascadeType.ALL)
    @JoinTable(name = "bus_route_dropoff_locations", joinColumns = @JoinColumn(name = "bus_route_id"), inverseJoinColumns = @JoinColumn(name = "location_id"))
    private List<Location> dropoffLocations;

    @OneToMany(mappedBy = "busRoute", fetch = FetchType.LAZY, cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Schedule> schedules;

    public Boolean addLocation(Location location, Boolean isPickupLocation) {
        if (isPickupLocation) {
            if (pickupLocations == null)
                pickupLocations = new ArrayList<>();
            pickupLocations.add(location);
            return true;
        } else {
            if (dropoffLocations == null)
                dropoffLocations = new ArrayList<>();
            dropoffLocations.add(location);
            return true;
        }
    }

    public Boolean deleteLocation(Integer locationId, Boolean isPickupLocation) {
        if (isPickupLocation) {
            if (pickupLocations != null) {
                return pickupLocations.removeIf(location -> location.getId().equals(locationId));
            }
        } else {
            if (dropoffLocations != null) {
                return dropoffLocations.removeIf(location -> location.getId().equals(locationId));
            }
        }
        return false;
    }

    public Boolean addSchedule(Schedule schedule) {
        if (schedules == null) {
            schedules = new ArrayList<>();
        }
        if (schedule.getName() == "") {
            schedule.setName("Lịch " + schedules.size());
        }
        schedule.setBusRoute(this);
        return schedules.add(schedule);
    }

    public Boolean deleteSchedule(Integer scheduleId) {
        if (schedules == null)
            return false;
        return schedules.removeIf((schedule) -> schedule.getId().equals(scheduleId));
    }
}
