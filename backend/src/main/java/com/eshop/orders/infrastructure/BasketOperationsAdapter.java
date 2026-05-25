package com.eshop.orders.infrastructure;

import com.eshop.basket.application.BasketService;
import com.eshop.infra.UserId;
import com.eshop.orders.application.BasketLineItem;
import com.eshop.orders.application.BasketSnapshot;
import com.eshop.orders.application.IBasketOperations;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class BasketOperationsAdapter implements IBasketOperations {

    private final BasketService basketService;

    public BasketOperationsAdapter(BasketService basketService) {
        this.basketService = basketService;
    }

    @Override
    public BasketSnapshot getBasket(UserId userId) {
        List<BasketLineItem> lines = basketService.getBasket(userId)
                .items()
                .stream()
                .map(item -> new BasketLineItem(
                        item.productId(),
                        item.productName(),
                        item.unitPrice(),
                        item.quantity()))
                .toList();
        return new BasketSnapshot(lines);
    }

    @Override
    public void clear(UserId userId) {
        basketService.clear(userId);
    }
}
