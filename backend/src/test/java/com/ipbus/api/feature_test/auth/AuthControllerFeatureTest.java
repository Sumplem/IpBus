package com.ipbus.api.feature_test.auth;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.ipbus.api.Application;
import com.ipbus.api.auth.dto.LoginDto;
import com.ipbus.api.auth.dto.RegisterDto;
import com.ipbus.api.role.Role;
import com.ipbus.api.role.RoleRepository;
import com.ipbus.api.user.UserEntity;
import com.ipbus.api.user.UserEntityRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.MOCK, classes = Application.class)
@AutoConfigureMockMvc
@ActiveProfiles("test")
class AuthControllerFeatureTest {
    @Autowired
    private MockMvc mockMvc;
    @Autowired
    private ObjectMapper objectMapper;
    @Autowired
    private RoleRepository roleRepository;
    @Autowired
    private UserEntityRepository userRepository;
    @Autowired
    private PasswordEncoder passwordEncoder;
    private Role customerRole;

    @BeforeEach
    void setup() {
        userRepository.deleteAll();
        roleRepository.deleteAll();

        customerRole = new Role();
        customerRole.setName("CUSTOMER");
        roleRepository.save(customerRole);
    }

    @Test
    void registerCustomer_ShouldReturnSuccessMessage() throws Exception {
        // Arrange
        RegisterDto registerDto = new RegisterDto();
        registerDto.setUsername("alice@gmail.com");
        registerDto.setPassword("Password@123");
        registerDto.setName("Alice");
        registerDto.setPhoneNumber("0123456789");

        // Act & Assert
        mockMvc.perform(post("/api/auth/register")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(registerDto)))
                .andExpect(status().isOk())
                .andExpect(content().string("User registered successfully"));
    }

    @Test
    void login_ShouldReturnTokenAndUserInfo() throws Exception {
        // Arrange: tạo user trước
        UserEntity user = new UserEntity();
        user.setUsername("bob@gmail.com");
        user.setPassword(passwordEncoder.encode("Password@123"));
        user.setName("Bob");
        user.setPhoneNumber("0123456789");
        user.setRole(customerRole);
        user.setDisable(false);
        userRepository.save(user);

        LoginDto loginDto = new LoginDto();
        loginDto.setUsername("bob@gmail.com");
        loginDto.setPassword("Password@123");

        // Act & Assert
        mockMvc.perform(post("/api/auth/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(loginDto)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.token").exists())
                .andExpect(jsonPath("$.name").value("Bob"))
                .andExpect(jsonPath("$.role").value("CUSTOMER"));
    }
}
