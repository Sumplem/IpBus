package com.ipbus.api.location.snapshot;

import com.fasterxml.jackson.databind.ObjectMapper;

import jakarta.persistence.AttributeConverter;
import jakarta.persistence.Converter;

@Converter(autoApply = false)
public class LocationSnapshotConverter implements AttributeConverter<LocationSnapshot, String> {

    private final ObjectMapper objectMapper = new ObjectMapper();

    @Override
    public String convertToDatabaseColumn(LocationSnapshot attribute) {
        try {
            return objectMapper.writeValueAsString(attribute);
        } catch (Exception e) {
            throw new IllegalArgumentException("Error converting LocationSnapshot to JSON", e);
        }
    }

    @Override
    public LocationSnapshot convertToEntityAttribute(String dbData) {
        try {
            return objectMapper.readValue(dbData, LocationSnapshot.class);
        } catch (Exception e) {
            throw new IllegalArgumentException("Error converting JSON to LocationSnapshot", e);
        }
    }
}