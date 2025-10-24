package com.ipbus.api.schedule.schedule;

import java.util.ArrayList;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.ipbus.api.bus.bus_route.BusRoute;
import com.ipbus.api.schedule.schedule_detail.ScheduleDetail;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Entity
@Table(name = "schedule")
public class Schedule {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    private String name;

    @OneToMany(mappedBy = "schedule", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<ScheduleDetail> scheduleDetails;

    @Column(nullable = false, columnDefinition = "INTEGER DEFAULT 0")
    private int daysInWeek; // use bitmask to store days in week

    @ManyToOne
    @JoinColumn(name = "bus_route_id", nullable = false)
    @JsonIgnore
    private BusRoute busRoute;

    public Boolean addDetail(ScheduleDetail detail) {
        if (scheduleDetails == null) {
            scheduleDetails = new ArrayList<>();
        }
        scheduleDetails.forEach((scheduleDetail) -> {
            if (scheduleDetail.getDepartureTime().equals(detail.getDepartureTime())) {
                throw new IllegalArgumentException("Đã tồn tại giờ khỏi hành này! " + scheduleDetail
                        .getDepartureTime());
            }
        });
        detail.setSchedule(this);
        scheduleDetails.add(detail);
        return true;
    }

    public Boolean deleteDetail(Integer id) {
        if (scheduleDetails == null)
            return false;
        return scheduleDetails.removeIf((scheduleDetail) -> scheduleDetail.getId().equals(id));
    }
}
