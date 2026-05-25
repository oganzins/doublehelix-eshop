package com.eshop.basket.domain;

import com.eshop.infra.UserId;

public interface BasketRepository {

    UserBasket getOrCreate(UserId userId);

    void save(UserBasket basket);

    void clear(UserId userId);
}
