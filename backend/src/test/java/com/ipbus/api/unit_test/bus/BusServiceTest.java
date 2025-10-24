package com.ipbus.api.unit_test.bus;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

import java.util.List;
import java.util.Optional;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import com.ipbus.api.bus.bus.Bus;
import com.ipbus.api.bus.bus.BusRepository;
import com.ipbus.api.bus.bus.BusService;
import com.ipbus.api.bus.bus_type.BusTypeService;

@ExtendWith(MockitoExtension.class)
public class BusServiceTest {

    @Mock
    private BusRepository busRepository;

    @Mock
    private BusTypeService busTypeService;

    @InjectMocks
    private BusService busService;

    @Test
    void getBus_busExists_returnsBus() {
        // Arrange
        Integer busId = 1;
        Bus bus = new Bus();
        bus.setId(busId);
        when(busRepository.findById(busId)).thenReturn(Optional.of(bus));

        // Act
        Bus result = busService.getBus(busId);

        // Assert
        assertEquals(busId, result.getId());
    }

    @Test
    void getBus_busNotFound_throwsException() {
        // Arrange
        when(busRepository.findById(anyInt())).thenReturn(Optional.empty());

        // Act & Assert
        assertThrows(IllegalArgumentException.class, () -> busService.getBus(99));
    }

    @Test
    void getBuses_returnsAllBuses() {
        // Arrange
        List<Bus> buses = List.of(new Bus(), new Bus());
        when(busRepository.findAll()).thenReturn(buses);

        // Act
        List<Bus> result = busService.getBuses();

        // Assert
        assertEquals(2, result.size());
    }
}