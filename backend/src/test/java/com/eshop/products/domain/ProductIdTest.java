package com.eshop.products.domain;

import org.junit.jupiter.api.Test;

import static org.assertj.core.api.Assertions.assertThat;


class ProductIdTest {

    @Test
    void of_seq1_producesExpectedUuid() {
        var id = ProductId.of(1);

        assertThat(id.asString()).matches("00000000-0000-0000-0001-000000000001");
    }

    @Test
    void of_seq20_producesExpectedUuid() {
        var id = ProductId.of(20);

        assertThat(id.asString()).matches("00000000-0000-0000-0001-000000000020");
    }

    @Test
    void of_seq100_producesExpectedUuid() {
        var id = ProductId.of(100);

        assertThat(id.asString()).matches("00000000-0000-0000-0001-000000000100");
    }

    @Test
    void of_sameSeed_returnEqualIds() {
        assertThat(ProductId.of(5)).isEqualTo(ProductId.of(5));
    }

    @Test
    void of_differentSeeds_returnDistinctIds() {
        assertThat(ProductId.of(1)).isNotEqualTo(ProductId.of(2));
    }

    @Test
    void asString_returnsUuidStringRepresentation() {
        var id = ProductId.of(1);

        assertThat(id.asString()).matches("[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}");
    }
}
