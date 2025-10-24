package com.ipbus.api.unit_test.location;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

import java.util.List;
import java.util.Optional;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import com.ipbus.api.location.Location;
import com.ipbus.api.location.LocationRepository;
import com.ipbus.api.location.LocationService;

@ExtendWith(MockitoExtension.class)
public class LocationServiceTest {

    @Mock
    private LocationRepository locationRepository;

    @InjectMocks
    private LocationService locationService;

    @Test
    void getById_locationExists_returnsLocation() {
        // Arrange
        Integer locationId = 1;
        Location location = new Location();
        location.setId(locationId);
        when(locationRepository.findById(locationId)).thenReturn(Optional.of(location));

        // Act
        Location result = locationService.getById(locationId);

        // Assert
        assertEquals(locationId, result.getId());
    }

    @Test
    void getById_locationNotFound_throwsException() {
        // Arrange
        when(locationRepository.findById(anyInt())).thenReturn(Optional.empty());

        // Act & Assert
        assertThrows(IllegalArgumentException.class, () -> locationService.getById(99));
    }

    @Test
    void getMainLocations_returnsLocations() {
        // Arrange
        List<Location> locations = List.of(new Location(), new Location());
        when(locationRepository.findByIsMainLocation(true)).thenReturn(locations);

        // Act
        List<Location> result = locationService.getMainLocations();

        // Assert
        assertEquals(2, result.size());
    }
}