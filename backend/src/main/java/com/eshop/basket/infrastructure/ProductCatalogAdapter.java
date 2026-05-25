package com.eshop.basket.infrastructure;

import com.eshop.basket.application.ProductCatalog;
import com.eshop.basket.application.ProductDetails;
import com.eshop.products.ProductService;
import com.eshop.products.domain.Product;
import com.eshop.products.domain.ProductId;
import com.eshop.products.domain.StockStatus;
import org.jspecify.annotations.NonNull;
import org.springframework.stereotype.Component;

import java.util.Optional;
import java.util.UUID;
import java.util.function.Function;

@Component
public class ProductCatalogAdapter implements ProductCatalog {

    private final ProductService productService;

    public ProductCatalogAdapter(ProductService productService) {
        this.productService = productService;
    }

    private static @NonNull Function<Product, ProductDetails> toProduct() {
        return p -> new ProductDetails(
                p.productId().value(),
                p.name(),
                p.price(),
                p.stockStatus() == StockStatus.InStock
        );
    }

    @Override
    public Optional<ProductDetails> getById(UUID productId) {
        return productService.getById(new ProductId(productId))
                .map(toProduct());
    }
}
