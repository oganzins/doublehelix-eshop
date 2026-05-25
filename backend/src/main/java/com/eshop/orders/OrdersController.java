package com.eshop.orders;

import com.eshop.infra.UserId;
import com.eshop.orders.application.CreateOrderRequest;
import com.eshop.orders.application.OrderService;
import com.eshop.orders.domain.Order;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/orders")
@PreAuthorize("isAuthenticated()")
public class OrdersController {

    private final OrderService orderService;

    public OrdersController(OrderService orderService) {
        this.orderService = orderService;
    }

    /**
     * POST /orders — creates a new order from the user's current basket.
     * Returns 400 if the basket is empty.
     * Returns 201 with { orderId, referenceNumber } on success.
     */
    @PostMapping
    public ResponseEntity<?> createOrder(@RequestBody CreateOrderRequest request,
                                         Authentication auth) {
        return orderService.createOrder(currentUserId(auth), request)
                .map(order -> ResponseEntity.status(201)
                        .<Object>body(Map.of(
                                "orderId", order.id().value(),
                                "referenceNumber", order.referenceNumber()
                        )))
                .orElse(ResponseEntity.badRequest().body("Basket is empty."));
    }

    /**
     * GET /orders — returns the authenticated user's order history.
     */
    @GetMapping
    public List<Order> getOrderHistory(Authentication auth) {
        return orderService.getOrderHistory(currentUserId(auth));
    }

    /**
     * GET /orders/{id} — returns a specific order.
     * Returns 404 if not found or the order does not belong to the requesting user.
     */
    @GetMapping("/{id}")
    public ResponseEntity<Order> getOrder(@PathVariable UUID id, Authentication auth) {
        return orderService.getOrderById(currentUserId(auth), id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    private UserId currentUserId(Authentication auth) {
        return UserId.of(auth.getName()); // JWT `sub` claim
    }
}
