package com.eshop.orders.application;

import com.eshop.infra.UserId;
import com.eshop.orders.domain.*;
import org.springframework.stereotype.Service;

import java.time.OffsetDateTime;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class OrderService {

    private final IOrderRepository orderRepository;
    private final IBasketOperations basketOperations;

    public OrderService(IOrderRepository orderRepository, IBasketOperations basketOperations) {
        this.orderRepository = orderRepository;
        this.basketOperations = basketOperations;
    }

    /**
     * Creates an order from the user's current basket.
     * Returns Optional.empty() if the basket is empty.
     * Reference number is not atomic — intentional demo simplification.
     */
    public Optional<Order> createOrder(UserId userId, CreateOrderRequest request) {
        BasketSnapshot basket = basketOperations.getBasket(userId);
        if (basket.isEmpty()) {
            return Optional.empty();
        }

        List<OrderItem> items = basket.items().stream()
                .map(line -> new OrderItem(
                        line.productId(), line.productName(), line.unitPrice(), line.quantity()))
                .toList();

        int seq = orderRepository.findAll().size() + 1;
        String ref = String.format("ORD-%04d", seq);

        Order order = new Order(
                OrderId.of(UUID.randomUUID()),
                userId,
                ref,
                OffsetDateTime.now(),
                items,
                new DeliveryAddress(
                        request.fullName(), request.line1(), request.line2(),
                        request.city(), request.postcode(), request.country()),
                OrderStatus.Processing
        );

        orderRepository.save(order);
        basketOperations.clear(userId);
        return Optional.of(order);
    }

    /**
     * Returns all orders for a given user.
     */
    public List<Order> getOrderHistory(UserId userId) {
        return orderRepository.findByUserId(userId);
    }

    /**
     * Returns a specific order by ID, only if it belongs to the requesting user.
     * Returns Optional.empty() if not found or belongs to another user (no 403 — just 404).
     */
    public Optional<Order> getOrderById(UserId userId, UUID orderId) {
        return orderRepository.findById(orderId)
                .filter(o -> o.userId().value().equals(userId.value()));
    }
}
