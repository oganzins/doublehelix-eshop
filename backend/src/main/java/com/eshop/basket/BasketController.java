package com.eshop.basket;

import com.eshop.basket.application.AddItemRequest;
import com.eshop.basket.application.BasketService;
import com.eshop.basket.domain.UserBasket;
import com.eshop.infra.UserId;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/basket")
@PreAuthorize("isAuthenticated()")
public class BasketController {

    private final BasketService basket;

    public BasketController(BasketService basketService) {
        this.basket = basketService;
    }

    @GetMapping
    public UserBasket getBasket(Authentication auth) {
        return basket.getBasket(currentUserId(auth));
    }

    @PostMapping("/items")
    public ResponseEntity<?> addItem(@RequestBody AddItemRequest request, Authentication auth) {
        var userId = currentUserId(auth);
        var error = basket.addItem(userId, request);

        return error
                .<ResponseEntity<?>>map(this::mapErrorToResponse)
                .orElseGet(() -> okBasketResponse(userId));
    }

    @PutMapping("/items/{productId}")
    public UserBasket updateQuantity(@PathVariable UUID productId,
                                     @RequestBody UpdateQuantityRequest body,
                                     Authentication auth) {
        basket.updateQuantity(currentUserId(auth), productId, body.newQuantity());
        return basket.getBasket(currentUserId(auth));
    }

    @DeleteMapping("/items/{productId}")
    public UserBasket removeItem(@PathVariable UUID productId, Authentication auth) {
        basket.removeItem(currentUserId(auth), productId);
        return basket.getBasket(currentUserId(auth));
    }

    @DeleteMapping
    public ResponseEntity<Void> clearBasket(Authentication auth) {
        basket.clear(currentUserId(auth));
        return ResponseEntity.noContent().build();
    }

    private ResponseEntity<?> mapErrorToResponse(String msg) {
        if (msg.contains("not found")) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.badRequest().body(msg);
    }

    private ResponseEntity<?> okBasketResponse(UserId userId) {
        return ResponseEntity.ok(basket.getBasket(userId));
    }

    private UserId currentUserId(Authentication auth) {
        return UserId.of(auth.getName());
    }
}
