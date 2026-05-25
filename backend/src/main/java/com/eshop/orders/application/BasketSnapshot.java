package com.eshop.orders.application;

import java.util.List;

public record BasketSnapshot(List<BasketLineItem> items) {
    public boolean isEmpty() {
        return items == null || items.isEmpty();
    }
}
