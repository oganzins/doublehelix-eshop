package com.eshop.orders.application;

import com.eshop.infra.UserId;

public interface IBasketOperations {
    /**
     * Returns a snapshot of the user's current basket.
     */
    BasketSnapshot getBasket(UserId userId);

    /**
     * Clears the user's basket after a successful order.
     */
    void clear(UserId userId);
}
