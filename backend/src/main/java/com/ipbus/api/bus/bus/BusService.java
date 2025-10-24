package com.ipbus.api.bus.bus;

import java.util.List;
import java.util.Optional;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Service;

import com.ipbus.api.bus.bus_type.BusTypeService;

import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class BusService {
    private final BusRepository busRepository;
    private final BusTypeService busTypeService;

    public List<Bus> getBuses() {
        return busRepository.findAll();
    }

    public Bus getBus(Integer id) {
        return busRepository.findById(id).orElseThrow(() -> new IllegalArgumentException("Không tìm thấy xe!"));
    }

    public Bus addBus(Bus bus) {
        Optional<Bus> existingBus = busRepository.findByPlateNumber(bus.getPlateNumber());

        if (existingBus.isPresent()) {
            throw new IllegalArgumentException("Không thể thêm xe vì trùng biển số!");
        }
        
        bus.setLat(10.762622);
        bus.setLng(106.660172);
        bus.setIsActive(true);
        bus.setType(busTypeService.getBusType(bus.getType().getId()));

        return busRepository.save(bus);
    }

    public Bus deleteBus(Integer id) {
        Bus bus = getBus(id);

        try {
            busRepository.delete(bus);
        } catch (DataIntegrityViolationException e) {
            throw new IllegalArgumentException("Không thể xóa xe vì có liên kết với các chuyến đi!");
        } catch (Exception e) {
            throw new IllegalArgumentException("Lỗi khi xóa tuyến xe!");
        }

        return bus;
    }

    public Bus changeStatus(Integer id, Boolean status) {
        Bus bus = getBus(id);
        bus.setIsActive(status);
        return busRepository.save(bus);
    }
}
