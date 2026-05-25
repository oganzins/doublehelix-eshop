package com.eshop.products.domain;

import org.assertj.core.api.Assertions;
import org.junit.jupiter.api.Test;

import java.math.BigDecimal;

import static org.assertj.core.api.Assertions.assertThat;


class ProductTest {

    private Product buildSample() {
        return new Product(
                ProductId.of(1),
                "ThinkPad X1 Carbon",
                "Lenovo",
                "Ultra-light business laptop",
                new BigDecimal("1299.99"),
                ProductCategory.Laptops,
                StockStatus.InStock,
                "https://example.com/thinkpad.jpg"
        );
    }

    @Test
    void record_accessors_returnConstructedValues() {
        var product = buildSample();

        assertThat(product.productId()).isEqualTo(ProductId.of(1));
        assertThat(product.name()).isEqualTo("ThinkPad X1 Carbon");
        assertThat(product.brand()).isEqualTo("Lenovo");
        assertThat(product.description()).isEqualTo("Ultra-light business laptop");
        assertThat(product.price()).isEqualByComparingTo(new BigDecimal("1299.99"));
        assertThat(product.category()).isEqualTo(ProductCategory.Laptops);
        assertThat(product.stockStatus()).isEqualTo(StockStatus.InStock);
        assertThat(product.imageUrl()).isEqualTo("https://example.com/thinkpad.jpg");
    }

    @Test
    void record_equality_holdsBetweenIdenticalInstances() {
        assertThat(buildSample()).isEqualTo(buildSample());
    }

    @Test
    void record_equality_distinguishesByProductId() {
        var a = new Product(
                ProductId.of(1), "Name", "Brand", "Desc",
                BigDecimal.ONE, ProductCategory.Phones, StockStatus.OutOfStock, "url"
        );
        var b = new Product(
                ProductId.of(2), "Name", "Brand", "Desc",
                BigDecimal.ONE, ProductCategory.Phones, StockStatus.OutOfStock, "url"
        );
        assertThat(a).isNotEqualTo(b);
    }
}
