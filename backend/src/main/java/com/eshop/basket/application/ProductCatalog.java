package com.eshop.basket.application;

import java.util.Optional;
import java.util.UUID;

public interface ProductCatalog {

    Optional<ProductDetails> getById(UUID productId);

}
