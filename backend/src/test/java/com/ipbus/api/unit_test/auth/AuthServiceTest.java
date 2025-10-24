package com.ipbus.api.unit_test.auth;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.ipbus.api.auth.AuthService;
import com.ipbus.api.role.RoleRepository;
import com.ipbus.api.user.UserEntity;
import com.ipbus.api.user.UserEntityRepository;

import java.util.Optional;

class AuthServiceTest {

    @Mock
    private PasswordEncoder passwordEncoder;

    @Mock
    private UserEntityRepository userRepository;

    @Mock
    private RoleRepository roleRepository;

    @InjectMocks
    private AuthService authService;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    void testRegister_Success() {
        String username = "testuser";
        String password = "password";
        String name = "Test User";
        String phoneNumber = "1234567890";
        Integer roleId = 1;

        when(userRepository.existsByUsername(username)).thenReturn(false);
        when(passwordEncoder.encode(password)).thenReturn("encodedPassword");
        when(roleRepository.findById(roleId)).thenReturn(Optional.of(new com.ipbus.api.role.Role()));
        when(userRepository.save(any(UserEntity.class))).thenAnswer(invocation -> invocation.getArgument(0));

        UserEntity result = authService.register(username, password, name, phoneNumber, roleId);

        assertNotNull(result);
        assertEquals(username, result.getUsername());
        assertEquals("encodedPassword", result.getPassword());
        assertEquals(name, result.getName());
        assertEquals(phoneNumber, result.getPhoneNumber());
        assertNotNull(result.getRole());
        assertFalse(result.getDisable());

        verify(userRepository).existsByUsername(username);
        verify(passwordEncoder).encode(password);
        verify(roleRepository).findById(roleId);
        verify(userRepository).save(any(UserEntity.class));
    }

    @Test
    void testRegister_UsernameExists() {
        String username = "existinguser";
        when(userRepository.existsByUsername(username)).thenReturn(true);

        IllegalArgumentException exception = assertThrows(IllegalArgumentException.class, () -> {
            authService.register(username, "password", "Name", "1234567890", 1);
        });

        assertEquals("Username đã tồn tại", exception.getMessage());
        verify(userRepository).existsByUsername(username);
        verifyNoMoreInteractions(userRepository, passwordEncoder, roleRepository);
    }
}