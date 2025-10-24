package com.ipbus.api.location.snapshot;

import java.util.List;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;

import jakarta.persistence.AttributeConverter;
import jakarta.persistence.Converter;

@Converter(autoApply = false)
public class LocationSnapshotListConverter implements AttributeConverter<List<LocationSnapshot>, String> {

    private final ObjectMapper objectMapper = new ObjectMapper();

    @Override
    public String convertToDatabaseColumn(List<LocationSnapshot> attribute) {
        try {
            return objectMapper.writeValueAsString(attribute);
        } catch (Exception e) {
            throw new IllegalArgumentException("Error converting List<LocationSnapshot> to JSON", e);
        }
    }

    @Override
    public List<LocationSnapshot> convertToEntityAttribute(String dbData) {
        try {
            return objectMapper.readValue(dbData, new TypeReference<List<LocationSnapshot>>() {
            });
        } catch (Exception e) {
            throw new IllegalArgumentException("Error converting JSON to List<LocationSnapshot>", e);
        }
    }
}