package com.ipbus.api.unit_test.user;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyInt;
import static org.mockito.Mockito.when;

import java.util.List;
import java.util.Optional;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import com.ipbus.api.role.RoleService;
import com.ipbus.api.user.UserEntity;
import com.ipbus.api.user.UserEntityRepository;
import com.ipbus.api.user.UserEntityService;

@ExtendWith(MockitoExtension.class)
public class UserEntityServiceTest {
    @Mock
    private UserEntityRepository userEntityRepository;

    @Mock
    private RoleService roleService;

    @InjectMocks
    private UserEntityService userEntityService;

    @Test
    void getUserById_userExists_returnsUser() {
        // Arrange
        Integer id = 1;
        UserEntity user = new UserEntity();
        user.setId(id);
        user.setName("Alice");
        when(userEntityRepository.findById(id)).thenReturn(Optional.of(user));

        // Act
        UserEntity result = userEntityService.getUser(id);

        // Assert
        assertEquals("Alice", result.getName());
    }

    @Test
    void getUserById_userNotFound_throwsException() {
        // Arrange
        when(userEntityRepository.findById(anyInt())).thenReturn(Optional.empty());

        // Act & Assert
        assertThrows(RuntimeException.class, () -> userEntityService.getUser(99));
    }

    @Test
    void getUsers_returnsAllUsers() {
        // Arrange
        List<UserEntity> mockUsers = List.of(new UserEntity(), new UserEntity());
        when(userEntityRepository.findAll()).thenReturn(mockUsers);

        // Act
        List<UserEntity> result = userEntityService.getUsers();

        // Assert
        assertEquals(2, result.size());
    }

    @Test
    void getUser_userExists_returnsUser() {
        // Arrange
        UserEntity user = new UserEntity();
        user.setId(1);
        when(userEntityRepository.findById(1)).thenReturn(Optional.of(user));

        // Act
        UserEntity result = userEntityService.getUser(1);

        // Assert
        assertEquals(1, result.getId());
    }

    @Test
    void getUser_userNotFound_throwsException() {
        // Arrange
        when(userEntityRepository.findById(99)).thenReturn(Optional.empty());

        // Act & Assert
        assertThrows(IllegalArgumentException.class, () -> userEntityService.getUser(99));
    }

    @Test
    void getUserByUsername_found_returnsUser() {
        // Arrange
        UserEntity user = new UserEntity();
        user.setUsername("john");
        when(userEntityRepository.findByUsername("john")).thenReturn(Optional.of(user));

        // Act
        UserEntity result = userEntityService.getUserByUsername("john");

        // Assert
        assertEquals("john", result.getUsername());
    }

    @Test
    void getUserByUsername_notFound_throwsException() {
        // Arrange
        when(userEntityRepository.findByUsername("unknown")).thenReturn(Optional.empty());

        // Act & Assert
        assertThrows(IllegalArgumentException.class, () -> userEntityService.getUserByUsername("unknown"));
    }

    @Test
    void getBusDrivers_returnsDrivers() {
        // Arrange
        int roleId = 2;
        List<UserEntity> drivers = List.of(new UserEntity(), new UserEntity());
        when(roleService.getBusDriverRoleId()).thenReturn(roleId);
        when(userEntityRepository.findByRoleIdAndDisableIsFalse(roleId)).thenReturn(drivers);

        // Act
        List<UserEntity> result = userEntityService.getBusDrivers();

        // Assert
        assertEquals(2, result.size());
    }

    @Test
    void getBusSupporters_returnsSupporters() {
        // Arrange
        int roleId = 3;
        List<UserEntity> supporters = List.of(new UserEntity());
        when(roleService.getBusSupporterRoleId()).thenReturn(roleId);
        when(userEntityRepository.findByRoleIdAndDisableIsFalse(roleId)).thenReturn(supporters);

        // Act
        List<UserEntity> result = userEntityService.getBusSupporters();

        // Assert
        assertEquals(1, result.size());
    }

    @Test
    void setStatus_changesStatusAndSaves() {
        // Arrange
        UserEntity user = new UserEntity();
        user.setId(5);
        user.setDisable(false);
        when(userEntityRepository.findById(5)).thenReturn(Optional.of(user));
        when(userEntityRepository.save(any(UserEntity.class))).thenAnswer(inv -> inv.getArgument(0));

        // Act
        UserEntity result = userEntityService.setStatus(5, true);

        // Assert
        assertTrue(result.getDisable());
    }

}
