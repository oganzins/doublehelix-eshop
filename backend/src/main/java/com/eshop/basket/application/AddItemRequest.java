package com.eshop.basket.application;

import java.util.UUID;

public record AddItemRequest(UUID productId, int quantity) {
}
