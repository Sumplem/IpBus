package com.ipbus.api.bus.bus_type;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

// import com.ipbus.api.bus.bus_seat.BusSeat;

import lombok.AllArgsConstructor;

// import java.util.ArrayList;
import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
// import org.springframework.web.bind.annotation.PathVariable;

@RestController
@RequestMapping("api/busType/")
@AllArgsConstructor
public class BusTypeController {
    private final BusTypeService busTypeService;
    // private final BusTypeRepository busTypeRepository;

    @GetMapping("list")
    public ResponseEntity<List<BusType>> getBusTypes() {
        return ResponseEntity.ok(busTypeService.getBusTypes());
    }

    // use to add bus_seat
    // @GetMapping("add_bus_seat/{id}")
    // public ResponseEntity<BusType> getMethodName(@PathVariable Integer id) {
    // BusType type = busTypeService.getBusType(id);
    // Integer cap = type.getCapacity();
    // List<BusSeat> busSeats = new ArrayList<>();
    // for (int i = 1; i <= cap; i++) {
    // BusSeat newBusSeat = new BusSeat();
    // newBusSeat.setName(Integer.toString(i));
    // newBusSeat.setNumber(i);
    // newBusSeat.setType(type);
    // busSeats.add(newBusSeat);
    // }
    // type.addBusSeats(busSeats);

    // return ResponseEntity.ok(busTypeRepository.save(type));
    // }

}
