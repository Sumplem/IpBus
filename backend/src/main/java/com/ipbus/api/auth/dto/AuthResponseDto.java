package com.ipbus.api.auth.dto;

import lombok.Data;

@Data
public class AuthResponseDto {

    private String tokenType = "Bearer ";
    private String token;
    private String name;
    private String role;

    public AuthResponseDto(String token, String name, String role) {
        this.token = token;
        this.name = name;
        this.role = role;
    }
}