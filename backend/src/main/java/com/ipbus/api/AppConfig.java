package com.ipbus.api;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;

import jakarta.annotation.PostConstruct;

@Configuration
public class AppConfig {

    @Value("${FRONT_END_URL:http://localhost:5173}")
    private String frontEndUrlValue;

    public static String FRONT_END_URL;

    @PostConstruct
    public void init() {
        FRONT_END_URL = frontEndUrlValue;
        System.out.println(FRONT_END_URL);
    }
}