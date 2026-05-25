package com.eshop.orders.infrastructure;

import com.eshop.infra.JsonFileStore;
import com.eshop.infra.UserId;
import com.eshop.orders.domain.*;
import com.fasterxml.jackson.core.type.TypeReference;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Repository;

import java.io.IOException;
import java.math.BigDecimal;
import java.nio.file.Path;
import java.time.OffsetDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public class JsonOrderRepository implements IOrderRepository {

    private final JsonFileStore<Order> store;

    public JsonOrderRepository(@Value("${eshop.data-dir}") String dataDir) throws IOException {
        this.store = new JsonFileStore<>(
                Path.of(dataDir, "orders.json"),
                new TypeReference<>() {
                }
        );
    }

    private static List<Order> getSeed() {
        UserId alice = UserId.of("00000000-0000-0000-0000-000000000001");
        DeliveryAddress addr = new DeliveryAddress(
                "Alice Demo", "1 Demo Street", null, "London", "EC1A 1BB", "United Kingdom");

        Order ord1 = new Order(
                OrderId.of(UUID.fromString("00000000-0000-0000-0002-000000000001")),
                alice, "ORD-0001",
                OffsetDateTime.parse("2026-04-13T12:00:00Z"),
                List.of(new OrderItem(
                        UUID.fromString("00000000-0000-0000-0001-000000000003"),
                        "MacBook Air M3", new BigDecimal("1299.99"), 1)),
                addr, OrderStatus.Delivered);

        Order ord2 = new Order(
                OrderId.of(UUID.fromString("00000000-0000-0000-0002-000000000002")),
                alice, "ORD-0002",
                OffsetDateTime.parse("2026-04-18T10:00:00Z"),
                List.of(
                        new OrderItem(UUID.fromString("00000000-0000-0000-0001-000000000016"),
                                "AirPods Pro 2", new BigDecimal("249.00"), 2),
                        new OrderItem(UUID.fromString("00000000-0000-0000-0001-000000000017"),
                                "MX Master 3S", new BigDecimal("99.99"), 1)),
                addr, OrderStatus.Dispatched);

        return List.of(ord1, ord2);
    }

    @Override
    public List<Order> findAll() {
        List<Order> items = store.load();
        if (items.isEmpty()) {
            List<Order> seed = getSeed();
            store.save(seed);
            return seed;
        }
        return items;
    }

    @Override
    public List<Order> findByUserId(UserId userId) {
        return findAll().stream()
                .filter(o -> o.userId().value().equals(userId.value()))
                .toList();
    }

    @Override
    public Optional<Order> findById(UUID orderId) {
        return findAll().stream()
                .filter(o -> o.id().value().equals(orderId))
                .findFirst();
    }

    @Override
    public void save(Order order) {
        List<Order> all = new ArrayList<>(findAll());
        all.removeIf(o -> o.id().equals(order.id()));
        all.add(order);
        store.save(all);
    }
}
