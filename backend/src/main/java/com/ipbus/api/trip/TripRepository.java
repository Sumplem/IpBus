package com.ipbus.api.trip;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.querydsl.QuerydslPredicateExecutor;

public interface TripRepository extends JpaRepository<Trip, Integer>, QuerydslPredicateExecutor<Trip> {
    List<Trip> findByBusId(Integer id);

    List<Trip> findByBusDriverId(Integer id);
    List<Trip> findByBusSupporterId(Integer id);
}
