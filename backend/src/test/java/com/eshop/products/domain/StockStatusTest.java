package com.eshop.products.domain;

import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.SerializationFeature;
import org.assertj.core.api.Assertions;
import org.junit.jupiter.api.Test;

import static org.assertj.core.api.Assertions.as;
import static org.assertj.core.api.Assertions.assertThat;


class StockStatusTest {

    private final ObjectMapper mapper = buildMapper();

    private static ObjectMapper buildMapper() {
        var m = new ObjectMapper();
        m.configure(SerializationFeature.WRITE_ENUMS_USING_TO_STRING, true);
        m.configure(DeserializationFeature.READ_ENUMS_USING_TO_STRING, true);
        return m;
    }

    @Test
    void twoValues_declaredInOrder() {
        var values = StockStatus.values();

        assertThat(values).containsExactly(
                StockStatus.InStock,
                StockStatus.OutOfStock
        );
    }

    @Test
    void serialises_inStock_asPascalCase() throws Exception {
        assertThat(mapper.writeValueAsString(StockStatus.InStock)).isEqualTo("\"InStock\"");
    }

    @Test
    void serialises_outOfStock_asPascalCase() throws Exception {
        assertThat(mapper.writeValueAsString(StockStatus.OutOfStock)).isEqualTo("\"OutOfStock\"");
    }

    @Test
    void deserialises_outOfStock_fromPascalCase() throws Exception {
        assertThat(mapper.readValue("\"OutOfStock\"", StockStatus.class)).isEqualTo(StockStatus.OutOfStock);
    }

    @Test
    void deserialises_inStock_fromPascalCase() throws Exception {
        assertThat(mapper.readValue("\"InStock\"", StockStatus.class)).isEqualTo(StockStatus.InStock);
    }
}
