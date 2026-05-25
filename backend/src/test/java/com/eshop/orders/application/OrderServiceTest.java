package com.eshop.orders.application;

import com.eshop.infra.UserId;
import com.eshop.orders.domain.IOrderRepository;
import com.eshop.orders.domain.Order;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class OrderServiceTest {

    private final UserId userId = UserId.of("00000000-0000-0000-0000-000000000001");
    @Mock
    private IOrderRepository orderRepository;
    @Mock
    private IBasketOperations basketOperations;
    @InjectMocks
    private OrderService service;

    @Test
    void createOrder_returnsEmpty_whenBasketIsEmpty() {
        when(basketOperations.getBasket(userId)).thenReturn(new BasketSnapshot(List.of()));
        var req = new CreateOrderRequest(
                "Alice", "1 St", null, "London", "EC1", "UK");

        var result = service.createOrder(userId, req);
        assertThat(result).isEmpty();
        verify(orderRepository, never()).save(any());
    }

    @Test
    void createOrder_assignsCorrectReferenceNumber() {
        var line = new BasketLineItem(
                UUID.randomUUID(), "Widget", new BigDecimal("10.00"), 1);
        when(basketOperations.getBasket(userId)).thenReturn(new BasketSnapshot(List.of(line)));
        when(orderRepository.findAll()).thenReturn(List.of());
        CreateOrderRequest req = new CreateOrderRequest(
                "Alice", "1 St", null, "London", "EC1", "UK");

        var result = service.createOrder(userId, req);

        assertThat(result).isPresent();
        assertThat(result.get().referenceNumber()).isEqualTo("ORD-0001");
    }
}
