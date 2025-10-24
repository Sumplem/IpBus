package com.ipbus.api.user;

import java.util.List;

import org.springframework.stereotype.Service;

import com.ipbus.api.role.RoleService;

import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class UserEntityService {
    private final UserEntityRepository userEntityRepository;
    private final RoleService roleService;

    public List<UserEntity> getUsers() {
        return userEntityRepository.findAll();
    }

    public UserEntity getUser(Integer id) {
        return userEntityRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Không tìm thấy người dùng này!"));
    }

    public UserEntity getUserByUsername(String username) {
        return userEntityRepository.findByUsername(username)
                .orElseThrow(() -> new IllegalArgumentException("Không tìm thấy người dùng này!"));
    }

    public List<UserEntity> getBusDrivers() {
        return userEntityRepository.findByRoleIdAndDisableIsFalse(roleService.getBusDriverRoleId());
    }

    public List<UserEntity> getBusSupporters() {
        return userEntityRepository.findByRoleIdAndDisableIsFalse(roleService.getBusSupporterRoleId());
    }

    public UserEntity setStatus(Integer id, Boolean status) {
        UserEntity user = getUser(id);
        user.setDisable(status);
        return userEntityRepository.save(user);
    }
}
