package com.ipbus.api.feature_test.bus_route;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.ipbus.api.Application;
import com.ipbus.api.bus.bus_route.BusRoute;
import com.ipbus.api.bus.bus_route.BusRouteService;
import com.ipbus.api.bus.dto.AddBusRouteRequest;
import com.ipbus.api.location.Location;
import com.ipbus.api.location.LocationService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;

import java.time.Duration;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.MOCK, classes = Application.class)
@AutoConfigureMockMvc
@ActiveProfiles("test")
class BusRouteControllerFeatureTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private BusRouteService busRouteService;

    @Autowired
    private LocationService locationService;

    private Integer startLocationId;
    private Integer endLocationId;

    @BeforeEach
    void setup() {
        busRouteService.listBusRoutes(null, null).forEach(busRoute -> busRouteService.deleteBusRoute(busRoute.getId()));
        locationService.getMainLocations().forEach(location -> locationService.deleteLocation(location.getId()));

        Location startLocation = new Location();
        startLocation.setName("Start Location");
        startLocation.setLat(10.0);
        startLocation.setLng(20.0);
        startLocation.setIsMainLocation(true);
        startLocationId = locationService.addLocation(startLocation).getId();

        Location endLocation = new Location();
        endLocation.setName("End Location");
        endLocation.setLat(30.0);
        endLocation.setLng(40.0);
        endLocation.setIsMainLocation(true);
        endLocationId = locationService.addLocation(endLocation).getId();
    }

    @Test
    void listBusRoutes_ShouldReturnListOfBusRoutes() throws Exception {
        // Arrange
        BusRoute busRoute = new BusRoute();
        busRoute.setStartLocation(locationService.getById(startLocationId));
        busRoute.setEndLocation(locationService.getById(endLocationId));
        busRoute.setPrice(100.0);
        busRouteService.addBusRoute(startLocationId, endLocationId, 100.0, Duration.ofMinutes(60));

        // Act & Assert
        mockMvc.perform(get("/api/bus_route/list"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].price").value(100.0));
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    void addBusRoute_ShouldCreateNewBusRoute() throws Exception {
        // Arrange
        AddBusRouteRequest request = new AddBusRouteRequest();
        request.setStartLocationId(startLocationId);
        request.setEndLocationId(endLocationId);
        request.setPrice(200.0);
        request.setTravelTime(Duration.ofMinutes(120));

        // Act & Assert
        mockMvc.perform(post("/api/bus_route")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.price").value(200.0));
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    void deleteBusRoute_ShouldRemoveBusRoute() throws Exception {
        // Arrange
        BusRoute busRoute = busRouteService.addBusRoute(startLocationId, endLocationId, 150.0, Duration.ofMinutes(90));

        // Act & Assert
        mockMvc.perform(delete("/api/bus_route/" + busRoute.getId()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.price").value(150.0));
    }
}