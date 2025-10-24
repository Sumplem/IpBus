package com.ipbus.api.user;

import org.modelmapper.ModelMapper;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ipbus.api.role.Role;
import com.ipbus.api.role.RoleRepository;
import com.ipbus.api.user.dto.UserEntityDto;

import lombok.AllArgsConstructor;

import java.util.List;
import java.util.stream.Collectors;
import org.springframework.web.bind.annotation.RequestParam;

@RestController
@RequestMapping("api/user")
@AllArgsConstructor
public class UserEntityController {
    private final UserEntityService userEntityService;
    private final RoleRepository roleRepository;
    private final ModelMapper modelMapper;

    @GetMapping("/welcome")
    public String getMethodName() {
        return "Welcome";
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping("/welcomeadmin")
    public String welcomAdmin() {
        return "WelcomeAdmin";
    }

    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping("/list")
    public ResponseEntity<List<UserEntityDto>> getUsers() {
        List<UserEntity> users = userEntityService.getUsers();
        return ResponseEntity.ok(users.stream()
                .map(user -> modelMapper.map(user, UserEntityDto.class)).collect(Collectors.toList()));
    }

    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping("/role/list")
    public ResponseEntity<List<Role>> getRoles() {
        return ResponseEntity.ok(roleRepository.findAll());
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PutMapping("/{id}/status")
    public ResponseEntity<UserEntityDto> changeStatus(@PathVariable Integer id, @RequestParam Boolean disable) {
        return ResponseEntity.ok(modelMapper.map(userEntityService.setStatus(id, disable), UserEntityDto.class));
    }

}
