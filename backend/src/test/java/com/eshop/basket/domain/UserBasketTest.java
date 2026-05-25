package com.eshop.basket.domain;

import com.eshop.infra.UserId;
import org.junit.jupiter.api.Test;

import java.math.BigDecimal;
import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

class UserBasketTest {

    private final UserId userId = UserId.of("00000000-0000-0000-0000-000000000099");
    private final UUID p1 = UUID.randomUUID();

    @Test
    void addItem_mergesQuantityForDuplicateProduct() {
        var basket = new UserBasket(userId);
        basket.addItem(p1, "Widget", new BigDecimal("10.00"), 2);
        basket.addItem(p1, "Widget", new BigDecimal("10.00"), 3);

        assertThat(basket.items()).hasSize(1);
        assertThat(basket.items().get(0).quantity()).isEqualTo(5);
    }

    @Test
    void updateQuantity_removesItemWhenZero() {
        var basket = new UserBasket(userId);
        basket.addItem(p1, "Widget", new BigDecimal("10.00"), 2);
        basket.updateQuantity(p1, 0);

        assertThat(basket.items()).isEmpty();
    }

    @Test
    void updateQuantity_removesItemWhenNegative() {
        var basket = new UserBasket(userId);
        basket.addItem(p1, "Widget", new BigDecimal("10.00"), 2);
        basket.updateQuantity(p1, -1);

        assertThat(basket.items()).isEmpty();
    }

    @Test
    void getTotal_sumsAllLineSubtotals() {
        var basket = new UserBasket(userId);
        basket.addItem(p1, "Widget", new BigDecimal("10.00"), 3);

        assertThat(basket.getTotal()).isEqualByComparingTo(new BigDecimal("30.00"));
    }

    @Test
    void getItems_returnsUnmodifiableList() {
        var basket = new UserBasket(userId);

        assertThatThrownBy(() -> basket.items().add(
                new BasketItem(p1, "X", BigDecimal.ONE, 1)))
                .isInstanceOf(UnsupportedOperationException.class);
    }
}
