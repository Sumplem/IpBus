package com.ipbus.api.location;

import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.dao.DataAccessException;
import org.springframework.dao.DataIntegrityViolationException;

import java.util.List;

@Service
@AllArgsConstructor
public class LocationService {
    private final LocationRepository locationRepository;

    public List<Location> getMainLocations() {
        return locationRepository.findByIsMainLocation(true);
    }

    public Location getById(Integer id) {
        return locationRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Không tìm thấy địa điểm! " + id));
    }

    public Location addLocation(Location location) {
        if (location == null || location.getName() == null || location.getName().isEmpty()) {
            throw new IllegalArgumentException("Invalid location name");
        }

        if (location.getLat() == null || location.getLng() == null ||
                location.getLat() < -90 || location.getLat() > 90 ||
                location.getLng() < -180 || location.getLng() > 180) {
            throw new IllegalArgumentException("Invalid latitude or longitude");
        }

        if (location.getIsMainLocation()
                && locationRepository.findByLatAndLng(location.getLat(), location.getLng()).isPresent()) {
            throw new IllegalArgumentException("Địa điểm chính đã tồn tại!");
        }

        try {
            return locationRepository.save(location);
        } catch (DataAccessException e) {
            throw new RuntimeException("Error saving location", e);
        }
    }

    public Location deleteLocation(Integer id) {
        Location location = getById(id);
        try {
            locationRepository.delete(location);
        } catch (DataIntegrityViolationException e) {
            throw new IllegalArgumentException("Không thể địa điểm vì có các tuyến xe sử dụng địa điểm này!");
        } catch (Exception e) {
            throw new IllegalArgumentException("Lỗi khi xóa địa điểm!");
        }
        return location;
    }

}