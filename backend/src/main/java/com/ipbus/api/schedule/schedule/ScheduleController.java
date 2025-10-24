package com.ipbus.api.schedule.schedule;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.ipbus.api.schedule.schedule_detail.ScheduleDetail;

import lombok.AllArgsConstructor;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.PutMapping;

@RestController
@RequestMapping("api/schedule")
@AllArgsConstructor
public class ScheduleController {
    private final ScheduleService scheduleService;

    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping("/{id}/detail")
    public ResponseEntity<Schedule> addDetail(@PathVariable Integer id, @RequestBody ScheduleDetail detail) {
        Schedule schedule = scheduleService.addDetail(id, detail);
        return ResponseEntity.ok(schedule);
    }

    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/{id}/detail")
    public ResponseEntity<Schedule> deleteDetail(@PathVariable Integer id, @RequestParam Integer detailId) {
        Schedule schedule = scheduleService.deleteDetail(id, detailId);
        return ResponseEntity.ok(schedule);
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PutMapping("/{id}/days_in_week")
    public ResponseEntity<Schedule> putMethodName(@PathVariable Integer id, @RequestParam Integer value) {
        Schedule schedule = scheduleService.changeDaysInWeek(id, value);
        return ResponseEntity.ok(schedule);
    }

}
