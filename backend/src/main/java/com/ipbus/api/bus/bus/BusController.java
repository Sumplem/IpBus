package com.ipbus.api.bus.bus;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import lombok.AllArgsConstructor;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;

@RestController
@RequestMapping("api/bus")
@AllArgsConstructor
public class BusController {
    private final BusService busService;

    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping("/list")
    public ResponseEntity<List<Bus>> getBuses() {
        List<Bus> buses = busService.getBuses();
        return ResponseEntity.ok(buses);
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping("")
    public ResponseEntity<Bus> addBus(@RequestBody Bus bus) {
        Bus newBus = busService.addBus(bus);

        return ResponseEntity.ok(newBus);
    }

    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/{id}")
    public ResponseEntity<Bus> deleteBus(@PathVariable Integer id) {
        Bus bus = busService.deleteBus(id);

        return ResponseEntity.ok(bus);
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PutMapping("/{id}/status")
    public ResponseEntity<Bus> changeStatus(@PathVariable Integer id, @RequestParam Boolean disable) {
        Bus bus = busService.changeStatus(id, disable);

        return ResponseEntity.ok(bus);
    }
}
