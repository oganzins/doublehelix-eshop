package com.eshop.basket.application;

import java.math.BigDecimal;
import java.util.UUID;

public record ProductDetails(UUID id, String name, BigDecimal price, boolean inStock) {
}
