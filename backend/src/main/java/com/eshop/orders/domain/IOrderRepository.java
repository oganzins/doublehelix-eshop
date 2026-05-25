package com.eshop.orders.domain;

import com.eshop.infra.UserId;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface IOrderRepository {
    /**
     * Returns all orders across all users. Used for sequential ref number generation.
     */
    List<Order> findAll();

    /**
     * Returns all orders for the given user.
     */
    List<Order> findByUserId(UserId userId);

    /**
     * Returns the order with the given ID, or empty if not found.
     */
    Optional<Order> findById(UUID orderId);

    /**
     * Inserts or replaces the order (upsert by orderId).
     */
    void save(Order order);
}
