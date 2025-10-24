package com.ipbus.api.auth.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class LoginDto {
    @Email
    @NotNull
    private String username;
    @NotNull
    private String password;
}
