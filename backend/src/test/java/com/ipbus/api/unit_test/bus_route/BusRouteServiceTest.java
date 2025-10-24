package com.ipbus.api.unit_test.bus_route;

import com.ipbus.api.bus.bus_route.BusRoute;
import com.ipbus.api.bus.bus_route.BusRouteRepository;
import com.ipbus.api.bus.bus_route.BusRouteService;
import com.ipbus.api.location.Location;
import com.ipbus.api.location.LocationService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.*;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.Duration;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;

@ExtendWith(MockitoExtension.class)
class BusRouteServiceTest {

    @Mock
    private BusRouteRepository busRouteRepository;

    @Mock
    private LocationService locationService;

    @InjectMocks
    private BusRouteService busRouteService;

    @Test
    void testGetById_Found() {
        BusRoute busRoute = new BusRoute();
        busRoute.setId(1);

        Mockito.when(busRouteRepository.findById(1)).thenReturn(Optional.of(busRoute));

        BusRoute result = busRouteService.getById(1);

        assertNotNull(result);
        assertEquals(1, result.getId());
    }

    @Test
    void testGetById_NotFound() {
        Mockito.when(busRouteRepository.findById(99)).thenReturn(Optional.empty());

        Exception exception = assertThrows(IllegalArgumentException.class, () -> busRouteService.getById(99));

        assertEquals("Không tìm thấy tuyến xe!", exception.getMessage());
    }

    @Test
    void testAddBusRoute_Success() {
        int startId = 1, endId = 2;
        double price = 100.0;
        Duration time = Duration.ofMinutes(90);

        Mockito.when(busRouteRepository.findByStartLocationIdAndEndLocationId(startId, endId))
                .thenReturn(Optional.empty());

        Location start = new Location();
        start.setId(startId);
        Location end = new Location();
        end.setId(endId);

        Mockito.when(locationService.getById(startId)).thenReturn(start);
        Mockito.when(locationService.getById(endId)).thenReturn(end);

        BusRoute savedRoute = new BusRoute();
        savedRoute.setStartLocation(start);
        savedRoute.setEndLocation(end);
        savedRoute.setPrice(price);
        savedRoute.setTravelTime(time);

        Mockito.when(busRouteRepository.save(any(BusRoute.class))).thenReturn(savedRoute);

        BusRoute result = busRouteService.addBusRoute(startId, endId, price, time);

        assertEquals(start, result.getStartLocation());
        assertEquals(end, result.getEndLocation());
        assertEquals(price, result.getPrice());
    }

    @Test
    void testAddBusRoute_AlreadyExists() {
        Mockito.when(busRouteRepository.findByStartLocationIdAndEndLocationId(1, 2))
                .thenReturn(Optional.of(new BusRoute()));

        Exception exception = assertThrows(IllegalArgumentException.class,
                () -> busRouteService.addBusRoute(1, 2, 100.0, Duration.ofMinutes(90)));

        assertEquals("Tuyến xe đã tồn tại!", exception.getMessage());
    }

    @Test
    void testAddBusRoute_StartLocationNotFound() {
        Mockito.when(busRouteRepository.findByStartLocationIdAndEndLocationId(1, 2))
                .thenReturn(Optional.empty());

        Mockito.when(locationService.getById(1)).thenThrow(new RuntimeException("Not found"));

        Exception exception = assertThrows(IllegalArgumentException.class,
                () -> busRouteService.addBusRoute(1, 2, 100.0, Duration.ofMinutes(90)));

        assertEquals("Không tìm thấy địa điểm bắt đầu!", exception.getMessage());
    }

    @Test
    void testDeleteBusRoute_Success() {
        BusRoute route = new BusRoute();
        route.setId(5);

        Mockito.when(busRouteRepository.findById(5)).thenReturn(Optional.of(route));

        BusRoute result = busRouteService.deleteBusRoute(5);

        Mockito.verify(busRouteRepository).delete(route);
        assertEquals(route, result);
    }

}
