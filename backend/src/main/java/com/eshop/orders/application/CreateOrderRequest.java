package com.eshop.orders.application;

public record CreateOrderRequest(
        String fullName,
        String line1,
        String line2,
        String city,
        String postcode,
        String country
) {
}
