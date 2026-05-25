package com.eshop.infra;

import java.util.UUID;

public record UserId(UUID value) {

    public static UserId of(String s) {
        return new UserId(UUID.fromString(s));
    }

    public static UserId newId() {
        return new UserId(UUID.randomUUID());
    }

    public String asString() {
        return value.toString();
    }

}
