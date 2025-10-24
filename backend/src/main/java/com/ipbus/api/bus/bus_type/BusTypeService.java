package com.ipbus.api.bus.bus_type;

import java.util.List;

import org.springframework.stereotype.Service;

import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class BusTypeService {
    private final BusTypeRepository busTypeRepository;

    public List<BusType> getBusTypes() {
        return busTypeRepository.findAll();
    }

    public BusType getBusType(Integer id) {
        return busTypeRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Không tìm thấy loại xe!"));
    }
}
