package com.eshop.basket.application;

import com.eshop.basket.domain.BasketRepository;
import com.eshop.basket.domain.UserBasket;
import com.eshop.infra.UserId;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.util.Optional;
import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class BasketServiceTest {

    private final UserId userId = UserId.of("00000000-0000-0000-0000-000000000001");
    private final UUID productId = UUID.randomUUID();
    @Mock
    private BasketRepository repository;
    @Mock
    private ProductCatalog productCatalog;
    @InjectMocks
    private BasketService service;

    @Test
    void addItem_returnsError_whenProductNotFound() {
        when(productCatalog.getById(productId)).thenReturn(Optional.empty());

        var result = service.addItem(userId, new AddItemRequest(productId, 1));

        assertThat(result).isPresent();
        assertThat(result.get()).contains("not found");
    }

    @Test
    void addItem_returnsError_whenProductOutOfStock() {
        var details = new ProductDetails(productId, "Widget",
                new BigDecimal("10.00"), false); // inStock = false
        when(productCatalog.getById(productId)).thenReturn(Optional.of(details));

        var result = service.addItem(userId, new AddItemRequest(productId, 1));

        assertThat(result).isPresent();
        assertThat(result.get()).contains("out of stock");
    }

    @Test
    void addItem_returnsEmpty_whenSuccessful() {
        var details = new ProductDetails(productId, "Widget",
                new BigDecimal("10.00"), true); // inStock = true
        when(productCatalog.getById(productId)).thenReturn(Optional.of(details));
        when(repository.getOrCreate(userId)).thenReturn(new UserBasket(userId));

        var result = service.addItem(userId, new AddItemRequest(productId, 1));

        assertThat(result).isEmpty();
        verify(repository).save(any(UserBasket.class));
    }
}
