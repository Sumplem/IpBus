package com.ipbus.api.feature_test.schedule;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.ipbus.api.Application;
import com.ipbus.api.bus.bus_route.BusRoute;
import com.ipbus.api.bus.bus_route.BusRouteService;
import com.ipbus.api.location.Location;
import com.ipbus.api.location.LocationService;
import com.ipbus.api.schedule.schedule.Schedule;
import com.ipbus.api.schedule.schedule.ScheduleRepository;
// import com.ipbus.api.schedule.schedule.ScheduleService;
import com.ipbus.api.schedule.schedule_detail.ScheduleDetail;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;

import java.time.LocalTime;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.MOCK, classes = Application.class)
@AutoConfigureMockMvc
@ActiveProfiles("test")
class ScheduleControllerFeatureTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    // @Autowired
    // private ScheduleService scheduleService;

    @Autowired
    private ScheduleRepository scheduleRepository;

    @Autowired
    private BusRouteService busRouteService;

    @Autowired
    private LocationService locationService;

    private BusRoute busRoute;
    private Schedule schedule;

    @BeforeEach
    void setup() {
        busRouteService.listBusRoutes(null, null).forEach(busRoute -> busRouteService.deleteBusRoute(busRoute.getId()));
        locationService.getMainLocations().forEach(location -> locationService.deleteLocation(location.getId()));

        Location location = new Location();
        location.setName("Main Location 1");
        location.setLat(10.0);
        location.setLng(20.0);
        location.setIsMainLocation(true);
        location = locationService.addLocation(location);

        Location location2 = new Location();
        location2.setName("Main Location 2");
        location2.setLat(11.0);
        location2.setLng(21.0);
        location2.setIsMainLocation(true);
        location2 = locationService.addLocation(location2);

        busRoute = new BusRoute();
        busRoute.setPrice(100.0);
        busRoute = busRouteService.addBusRoute(location.getId(), location2.getId(), 100.0, java.time.Duration.ofMinutes(60));

        schedule = new Schedule();
        schedule.setName("Test Schedule");
        schedule.setDaysInWeek(5);
        schedule.setBusRoute(busRoute);
        schedule = scheduleRepository.save(schedule); // Explicitly save the schedule
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    void addDetail_ShouldAddScheduleDetail() throws Exception {
        // Arrange
        ScheduleDetail detail = new ScheduleDetail();
        detail.setDepartureTime(LocalTime.of(10, 0));
        detail.setTripNumber(1);

        // Act & Assert
        mockMvc.perform(post("/api/schedule/" + schedule.getId() + "/detail")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(detail)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.scheduleDetails[0].departureTime").value("10:00:00"));
    }

    // @Test
    // @WithMockUser(roles = "ADMIN")
    // void deleteDetail_ShouldRemoveScheduleDetail() throws Exception {
    //     // Arrange
    //     ScheduleDetail detail = new ScheduleDetail();
    //     detail.setDepartureTime(LocalTime.of(11, 0)); // Unique time
    //     detail.setTripNumber(2);
    //     scheduleService.addDetail(schedule.getId(), detail);

    //     // Act & Assert
    //     mockMvc.perform(delete("/api/schedule/" + schedule.getId() + "/detail")
    //             .param("detailId", detail.getId().toString()))
    //             .andExpect(status().isOk())
    //             .andExpect(jsonPath("$.scheduleDetails").isEmpty());
    // }

    @Test
    @WithMockUser(roles = "ADMIN")
    void changeDaysInWeek_ShouldUpdateDaysInWeek() throws Exception {
        // Act & Assert
        mockMvc.perform(put("/api/schedule/" + schedule.getId() + "/days_in_week")
                .param("value", "7"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.daysInWeek").value(7));
    }
}