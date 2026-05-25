package com.eshop.orders.domain;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.eshop.infra.UserId;

import java.math.BigDecimal;
import java.time.OffsetDateTime;
import java.util.List;

@JsonIgnoreProperties(ignoreUnknown = true)
public record Order(
        OrderId id,
        UserId userId,
        String referenceNumber,
        OffsetDateTime createdAt,
        List<OrderItem> items,
        DeliveryAddress deliveryAddress,
        OrderStatus status
) {
    @JsonProperty
    public BigDecimal total() {
        return items.stream()
                .map(OrderItem::subtotal)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
    }
}
