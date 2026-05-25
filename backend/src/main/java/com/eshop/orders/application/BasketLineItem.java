package com.eshop.orders.application;

import java.math.BigDecimal;
import java.util.UUID;

public record BasketLineItem(
        UUID productId,
        String productName,
        BigDecimal unitPrice,
        int quantity
) {
}
