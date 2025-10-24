package com.ipbus.api.unit_test.trip;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

import java.util.List;
import java.util.Optional;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import com.ipbus.api.trip.Trip;
import com.ipbus.api.trip.TripRepository;
import com.ipbus.api.trip.TripService;
import com.ipbus.api.user.UserEntityService;

@ExtendWith(MockitoExtension.class)
public class TripServiceTest {

    @Mock
    private TripRepository tripRepository;

    @Mock
    private UserEntityService userEntityService;

    @InjectMocks
    private TripService tripService;

    @Test
    void getTrip_tripExists_returnsTrip() {
        // Arrange
        Integer tripId = 1;
        Trip trip = new Trip();
        trip.setId(tripId);
        when(tripRepository.findById(tripId)).thenReturn(Optional.of(trip));

        // Act
        Trip result = tripService.getTrip(tripId);

        // Assert
        assertEquals(tripId, result.getId());
    }

    @Test
    void getTrip_tripNotFound_throwsException() {
        // Arrange
        when(tripRepository.findById(anyInt())).thenReturn(Optional.empty());

        // Act & Assert
        assertThrows(IllegalArgumentException.class, () -> tripService.getTrip(99));
    }

    @Test
    void getTripsByBusId_returnsTrips() {
        // Arrange
        Integer busId = 1;
        List<Trip> trips = List.of(new Trip(), new Trip());
        when(tripRepository.findByBusId(busId)).thenReturn(trips);

        // Act
        List<Trip> result = tripService.getTripsByBusId(busId);

        // Assert
        assertEquals(2, result.size());
    }

}