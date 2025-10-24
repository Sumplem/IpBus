package com.ipbus.api.user.dto;

import com.ipbus.api.role.Role;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UserEntityDto {
    private Integer id;
    private String name;
    private String phoneNumber;
    private Role role;
    private Boolean disable;
}
