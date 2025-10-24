package com.ipbus.api.feature_test.location;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.ipbus.api.Application;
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

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.MOCK, classes = Application.class)
@AutoConfigureMockMvc
@ActiveProfiles("test")
class LocationControllerFeatureTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private LocationService locationService;

    @BeforeEach
    void setup() {
        locationService.getMainLocations().forEach(location -> locationService.deleteLocation(location.getId()));
    }

    @Test
    void getMainLocations_ShouldReturnListOfLocations() throws Exception {
        // Arrange
        Location location = new Location();
        location.setName("Main Location");
        location.setLat(10.0);
        location.setLng(20.0);
        location.setIsMainLocation(true);
        locationService.addLocation(location);

        // Act & Assert
        mockMvc.perform(get("/api/location/main_location"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].name").value("Main Location"));
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    void postLocation_ShouldAddLocation() throws Exception {
        // Arrange
        Location location = new Location();
        location.setName("New Location");
        location.setLat(15.0);
        location.setLng(25.0);
        location.setIsMainLocation(false);

        // Act & Assert
        mockMvc.perform(post("/api/location")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(location)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value("New Location"));
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    void deleteLocation_ShouldRemoveLocation() throws Exception {
        // Arrange
        Location location = new Location();
        location.setName("Location to Delete");
        location.setLat(30.0);
        location.setLng(40.0);
        location.setIsMainLocation(false);
        Location savedLocation = locationService.addLocation(location);

        // Act & Assert
        mockMvc.perform(delete("/api/location/" + savedLocation.getId()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value("Location to Delete"));
    }
}