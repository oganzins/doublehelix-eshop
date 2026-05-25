package com.eshop.products.domain;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.math.BigDecimal;

public record Product(
        @JsonProperty("id") ProductId productId,
        String name,
        String brand,
        String description,
        BigDecimal price,
        ProductCategory category,
        StockStatus stockStatus,
        String imageUrl
) {
}
