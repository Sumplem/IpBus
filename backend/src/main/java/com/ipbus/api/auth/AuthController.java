package com.ipbus.api.auth;

import org.modelmapper.ModelMapper;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ipbus.api.auth.dto.AdminRegisterDto;
import com.ipbus.api.auth.dto.AuthResponseDto;
import com.ipbus.api.auth.dto.LoginDto;
import com.ipbus.api.auth.dto.RegisterDto;
import com.ipbus.api.role.RoleRepository;
import com.ipbus.api.security.JwtGenerator;
import com.ipbus.api.user.UserEntity;
import com.ipbus.api.user.UserEntityRepository;
import com.ipbus.api.user.dto.UserEntityDto;

import jakarta.validation.Valid;
import lombok.AllArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

@RestController
@RequestMapping("api/auth")
@AllArgsConstructor
public class AuthController {

    private final ModelMapper modalMapper;
    private final AuthService authService;
    private AuthenticationManager authenticationManager;
    private UserEntityRepository userRepository;
    private RoleRepository roleRepository;
    private JwtGenerator jwtGenerator;

    @PostMapping("login")
    public ResponseEntity<AuthResponseDto> login(@Valid @RequestBody LoginDto loginDto) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(loginDto.getUsername(), loginDto.getPassword()));

        SecurityContextHolder.getContext().setAuthentication(authentication);
        String token = jwtGenerator.generateToken(authentication);
        UserEntity user = userRepository.findByUsername(loginDto.getUsername()).get();
        String name = user.getName();
        String role = user.getRole().getName();
        return ResponseEntity.ok(new AuthResponseDto(token, name, role));
    }

    @PostMapping("register")
    public ResponseEntity<String> registerCustomer(@Valid @RequestBody RegisterDto registerDto) {
        authService.register(registerDto.getUsername(), registerDto.getPassword(), registerDto.getName(),
                registerDto.getPhoneNumber(),
                roleRepository.findByName("CUSTOMER").get().getId());

        return ResponseEntity.ok("User registered successfully");
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping("register_admin")
    public ResponseEntity<UserEntityDto> postMethodName(@Valid @RequestBody AdminRegisterDto registerDto) {
        UserEntity user = authService.register(registerDto.getUsername(), registerDto.getPassword(),
                registerDto.getName(),
                registerDto.getPhoneNumber(),
                registerDto.getRoleId());

        return ResponseEntity.ok(modalMapper.map(user, UserEntityDto.class));
    }

}