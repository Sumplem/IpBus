package com.ipbus.api.role;

import java.util.List;

import org.springframework.boot.ApplicationRunner;
import org.springframework.context.annotation.Bean;

import org.springframework.context.annotation.Configuration;

@Configuration
public class RoleInitializer {

    @Bean
    public ApplicationRunner initRoles(RoleRepository roleRepository) {
        return args -> {
            List<String> roles = List.of("ADMIN", "CUSTOMER", "BUS_DRIVER", "BUS_SUPPORTER");
            for (String role : roles) {
                if (!roleRepository.existsByName(role)) {
                    Role newRole = new Role();
                    newRole.setName(role);
                    roleRepository.save(newRole);
                }
            }
        };

    }
}