package com.eshop.infra;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.PropertyNamingStrategies;
import com.fasterxml.jackson.databind.SerializationFeature;
import com.fasterxml.jackson.datatype.jsr310.JavaTimeModule;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardCopyOption;
import java.util.ArrayList;
import java.util.List;

import static java.nio.file.Files.deleteIfExists;

public class JsonFileStore<T> {

    private static final ObjectMapper MAPPER = buildMapper();

    private final Path filePath;
    private final TypeReference<List<T>> typeRef;
    private final Object lock = new Object();
    private List<T> cache;

    public JsonFileStore(Path filePath, TypeReference<List<T>> typeRef) throws IOException {
        this.filePath = filePath;
        this.typeRef = typeRef;
        Files.createDirectories(filePath.getParent());
    }

    private static ObjectMapper buildMapper() {
        ObjectMapper mapper = new ObjectMapper();
        mapper.setPropertyNamingStrategy(PropertyNamingStrategies.LOWER_CAMEL_CASE);
        mapper.registerModule(new JavaTimeModule());
        mapper.disable(SerializationFeature.WRITE_DATES_AS_TIMESTAMPS);
        mapper.configure(SerializationFeature.WRITE_ENUMS_USING_TO_STRING, true);
        mapper.configure(DeserializationFeature.READ_ENUMS_USING_TO_STRING, true);
        return mapper;
    }

    public List<T> load() {
        synchronized (lock) {
            if (cache != null) return cache;
            if (!Files.exists(filePath)) {
                cache = new ArrayList<>();
                return cache;
            }
            try {
                cache = MAPPER.readValue(filePath.toFile(), typeRef);
                return cache;
            } catch (IOException e) {
                throw new RuntimeException("Failed to read " + filePath, e);
            }
        }
    }

    public void save(List<T> items) {
        synchronized (lock) {
            Path tmp = filePath.resolveSibling(filePath.getFileName() + ".tmp");
            try {
                MAPPER.writeValue(tmp.toFile(), items);
                Files.move(tmp, filePath, StandardCopyOption.REPLACE_EXISTING, StandardCopyOption.ATOMIC_MOVE);
                cache = new ArrayList<>(items);
            } catch (IOException e) {
                throw new RuntimeException("Failed to save " + filePath, e);
            }
        }
    }

    public void clear() {
        synchronized (lock) {
            try {
                deleteIfExists(filePath);
                cache = null;
            } catch (IOException e) {
                throw new RuntimeException("Failed to clear " + filePath, e);
            }
        }
    }
}
