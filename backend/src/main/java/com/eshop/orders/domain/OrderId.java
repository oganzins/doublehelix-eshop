package com.eshop.orders.domain;

import java.util.UUID;

public record OrderId(UUID value) {

    public static OrderId of(UUID uuid) {
        return new OrderId(uuid);
    }

    public String asString() {
        return value.toString();
    }

}
