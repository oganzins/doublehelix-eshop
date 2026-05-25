package com.eshop.orders.domain;

public record DeliveryAddress(
        String fullName,
        String line1,
        String line2,
        String city,
        String postcode,
        String country
) {
}
