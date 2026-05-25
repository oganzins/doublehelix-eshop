package com.eshop.basket.infrastructure;

import com.eshop.basket.domain.BasketItem;
import com.eshop.basket.domain.BasketRepository;
import com.eshop.basket.domain.UserBasket;
import com.eshop.infra.JsonFileStore;
import com.eshop.infra.UserId;
import com.fasterxml.jackson.core.type.TypeReference;
import org.jspecify.annotations.NonNull;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Repository;

import java.io.IOException;
import java.math.BigDecimal;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Repository
public class JsonBasketRepository implements BasketRepository {

    private final JsonFileStore<UserBasket> store;

    public JsonBasketRepository(@Value("${eshop.data-dir}") String dataDir) throws IOException {
        this.store = new JsonFileStore<>(
                Path.of(dataDir, "baskets.json"),
                new TypeReference<>() {
                }
        );
    }

    private static List<UserBasket> getSeed() {
        var bob = UserId.of("00000000-0000-0000-0000-000000000002");
        var iphone15 = UUID.fromString("00000000-0000-0000-0001-000000000006");
        var bobBasket = new UserBasket(bob, List.of(
                new BasketItem(iphone15, "iPhone 15", new BigDecimal("999.00"), 1)
        ));
        return List.of(bobBasket);
    }

    @Override
    public UserBasket getOrCreate(UserId userId) {
        return loadAll().stream()
                .filter(b -> b.userId().value().equals(userId.value()))
                .findFirst()
                .orElse(new UserBasket(userId));
    }

    @Override
    public void save(UserBasket basket) {
        var all = new ArrayList<>(loadAll());
        all.removeIf(b -> b.userId().value().equals(basket.userId().value()));
        all.add(basket);
        store.save(all);
    }

    @Override
    public void clear(UserId userId) {
        save(new UserBasket(userId));
    }

    private List<UserBasket> loadAll() {
        var items = store.load();
        if (items.isEmpty()) {
            return seededBasket();
        }
        return items;
    }

    private @NonNull List<UserBasket> seededBasket() {
        List<UserBasket> seed = getSeed();
        store.save(seed);
        return seed;
    }
}
