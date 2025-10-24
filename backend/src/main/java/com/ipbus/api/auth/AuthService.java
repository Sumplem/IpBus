package com.ipbus.api.auth;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import com.ipbus.api.role.RoleRepository;
import com.ipbus.api.user.UserEntity;
import com.ipbus.api.user.UserEntityRepository;

import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class AuthService {
    private PasswordEncoder passwordEncoder;
    private UserEntityRepository userRepository;
    private RoleRepository roleRepository;

    public UserEntity register(String username, String password, String name, String phoneNumber, Integer roleId) {
        if (userRepository.existsByUsername(username)) {
            throw new IllegalArgumentException("Username đã tồn tại");
        }

        UserEntity user = new UserEntity();
        user.setUsername(username);
        user.setPassword(passwordEncoder.encode(password));

        user.setName(name);
        user.setPhoneNumber(phoneNumber);
        user.setRole(roleRepository.findById(roleId).get());
        user.setDisable(false);

        return userRepository.save(user);
    }
}
