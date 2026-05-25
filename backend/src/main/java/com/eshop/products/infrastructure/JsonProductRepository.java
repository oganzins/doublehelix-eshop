package com.eshop.products.infrastructure;

import com.eshop.infra.JsonFileStore;
import com.eshop.products.domain.Product;
import com.eshop.products.domain.ProductCategory;
import com.eshop.products.domain.ProductId;
import com.eshop.products.domain.ProductRepository;
import com.fasterxml.jackson.core.type.TypeReference;
import org.jspecify.annotations.NonNull;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Repository;

import java.io.IOException;
import java.nio.file.Path;
import java.util.List;
import java.util.Optional;

@Repository
public class JsonProductRepository implements ProductRepository {

    private final JsonFileStore<Product> store;

    public JsonProductRepository(@Value("${eshop.data-dir}") String dataDir) throws IOException {
        this.store = new JsonFileStore<>(
                Path.of(dataDir, "products.json"),
                new TypeReference<>() {
                }
        );
    }

    @Override
    public List<Product> findAll() {
        List<Product> items = store.load();
        if (items.isEmpty()) {
            return seededItems();
        }
        return items;
    }

    @Override
    public Optional<Product> findById(ProductId id) {
        return findAll().stream()
                .filter(p -> p.productId().value().equals(id.value()))
                .findFirst();
    }

    @Override
    public List<Product> findByCategory(ProductCategory category) {
        return findAll().stream()
                .filter(p -> p.category() == category)
                .toList();
    }

    private @NonNull List<Product> seededItems() {
        List<Product> seed = ProductSeedData.getSeed();
        store.save(seed);
        return seed;
    }
}
