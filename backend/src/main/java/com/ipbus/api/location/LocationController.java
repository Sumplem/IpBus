package com.ipbus.api.location;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import lombok.AllArgsConstructor;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

@RestController
@RequestMapping("api/location")
@AllArgsConstructor
public class LocationController {
    private final LocationService locationService;

    @GetMapping("/main_location")
    public List<Location> getMainLocation() {
        return locationService.getMainLocations();
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping("")
    public ResponseEntity<Location> postLocation(@RequestBody Location location) {
        Location addedLocation = locationService.addLocation(location);

        return ResponseEntity.ok(addedLocation);
    }

    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/{id}")
    public ResponseEntity<Location> deleteLocation(@PathVariable Integer id) {
        Location location = locationService.deleteLocation(id);
        return ResponseEntity.ok(location);
    }

}
