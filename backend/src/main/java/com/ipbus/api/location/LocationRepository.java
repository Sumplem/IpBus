package com.ipbus.api.location;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

public interface LocationRepository extends JpaRepository<Location, Integer> {
    List<Location> findByIsMainLocation(Boolean isMainLocation); // true for main location, false for sub location

    Optional<Location> findByLatAndLng(Double lat, Double lng);
}
