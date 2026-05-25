package com.eshop.basket.domain;

import com.eshop.infra.UserId;
import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.UUID;

@JsonIgnoreProperties(ignoreUnknown = true)
public record UserBasket(UserId userId, List<BasketItem> items) {

    public UserBasket(UserId userId) {
        this(userId, new ArrayList<>());
    }

    @JsonCreator
    public UserBasket(
            @JsonProperty("userId") UserId userId,
            @JsonProperty("items") List<BasketItem> items) {
        this.userId = userId;
        this.items = new ArrayList<>(items != null ? items : List.of());
    }

    @Override
    public List<BasketItem> items() {
        return Collections.unmodifiableList(items);
    }

    public BigDecimal getTotal() {
        return items.stream()
                .map(BasketItem::subtotal)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
    }

    public void addItem(UUID productId, String productName, BigDecimal unitPrice, int quantity) {
        for (int i = 0; i < items.size(); i++) {
            if (items.get(i).productId().equals(productId)) {
                var existing = items.get(i);
                items.set(i, new BasketItem(productId, productName, unitPrice,
                        existing.quantity() + quantity));
                return;
            }
        }
        items.add(new BasketItem(productId, productName, unitPrice, quantity));
    }

    public void updateQuantity(UUID productId, int newQuantity) {
        if (newQuantity <= 0) {
            removeItem(productId);
            return;
        }
        for (int i = 0; i < items.size(); i++) {
            if (items.get(i).productId().equals(productId)) {
                var existing = items.get(i);
                items.set(i, new BasketItem(productId, existing.productName(),
                        existing.unitPrice(), newQuantity));
                return;
            }
        }
    }

    public void removeItem(UUID productId) {
        items.removeIf(i -> i.productId().equals(productId));
    }

    public void clear() {
        items.clear();
    }
}
