package com.eshop.products.infrastructure;

import com.eshop.products.domain.ProductCategory;
import com.eshop.products.domain.StockStatus;
import org.junit.jupiter.api.Test;

import static org.assertj.core.api.Assertions.assertThat;

class ProductSeedDataTest {

    @Test
    void seedContainsExactly20Products() {
        assertThat(ProductSeedData.getSeed()).hasSize(20);
    }

    @Test
    void seedContains5ProductsPerCategory() {
        var seed = ProductSeedData.getSeed();
        for (var cat : ProductCategory.values()) {
            long count = seed.stream()
                    .filter(p -> p.category() == cat)
                    .count();
            assertThat(count)
                    .as("category %s should have 5 products", cat)
                    .isEqualTo(5);
        }
    }

    @Test
    void seedContains4OutOfStockProducts() {
        long outOfStock = ProductSeedData.getSeed().stream()
                .filter(p -> p.stockStatus() == StockStatus.OutOfStock)
                .count();
        assertThat(outOfStock).isEqualTo(4);
    }
}
