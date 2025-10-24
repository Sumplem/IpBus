package com.ipbus.api.bus.bus;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

public interface BusRepository extends JpaRepository<Bus, Integer> {
    Optional<Bus> findByPlateNumber(String plateNumber);
}
