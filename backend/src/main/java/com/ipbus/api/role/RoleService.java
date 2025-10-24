package com.ipbus.api.role;

import org.springframework.stereotype.Service;

import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class RoleService {
    private final RoleRepository roleRepository;

    public Role getRoleByName(String name) {
        return roleRepository.findByName(name)
                .orElseThrow(() -> new IllegalArgumentException("Không tìm thấy vai trò!"));
    }

    public Integer getBusDriverRoleId() {
        return getRoleByName("BUS_DRIVER").getId();
    }

    public Integer getBusSupporterRoleId() {
        return getRoleByName("BUS_SUPPORTER").getId();
    }

    public Integer getAdminRoleId() {
        return getRoleByName("ADMIN").getId();
    }

    public Integer getCustomerRoleId() {
        return getRoleByName("CUSTOMER").getId();
    }
}
