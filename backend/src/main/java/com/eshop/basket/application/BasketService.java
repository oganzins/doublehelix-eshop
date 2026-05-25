package com.eshop.basket.application;

import com.eshop.basket.domain.BasketRepository;
import com.eshop.basket.domain.UserBasket;
import com.eshop.infra.UserId;
import org.springframework.stereotype.Service;

import java.util.Optional;
import java.util.UUID;

@Service
public class BasketService {

    private final BasketRepository repository;
    private final ProductCatalog productCatalog;

    public BasketService(BasketRepository repository, ProductCatalog productCatalog) {
        this.repository = repository;
        this.productCatalog = productCatalog;
    }

    public UserBasket getBasket(UserId userId) {
        return repository.getOrCreate(userId);
    }

    public Optional<String> addItem(UserId userId, AddItemRequest request) {
        Optional<ProductDetails> product = productCatalog.getById(request.productId());
        if (product.isEmpty()) {
            return Optional.of("Product not found.");
        }
        if (!product.get().inStock()) {
            return Optional.of("Product is out of stock.");
        }
        UserBasket basket = repository.getOrCreate(userId);
        basket.addItem(request.productId(), product.get().name(),
                product.get().price(), request.quantity());
        repository.save(basket);
        return Optional.empty();
    }

    public void updateQuantity(UserId userId, UUID productId, int newQuantity) {
        UserBasket basket = repository.getOrCreate(userId);
        basket.updateQuantity(productId, newQuantity);
        repository.save(basket);
    }

    public void removeItem(UserId userId, UUID productId) {
        UserBasket basket = repository.getOrCreate(userId);
        basket.removeItem(productId);
        repository.save(basket);
    }

    public void clear(UserId userId) {
        repository.clear(userId);
    }
}
