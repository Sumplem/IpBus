package com.ipbus.api.bus.bus_route;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.querydsl.QuerydslPredicateExecutor;
import java.util.Optional;

public interface BusRouteRepository extends JpaRepository<BusRoute, Integer>, QuerydslPredicateExecutor<BusRoute> {
    Optional<BusRoute> findById(Integer id);

    Optional<BusRoute> findByStartLocationIdAndEndLocationId(Integer startLocationId, Integer endLocationId);

}
