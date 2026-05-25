package com.eshop.products.domain;

import java.util.UUID;

public record ProductId(UUID value) {

    public static ProductId of(int seq) {
        return new ProductId(UUID.fromString(
                String.format("00000000-0000-0000-0001-%012d", seq)));
    }

    public String asString() {
        return value.toString();
    }

}
