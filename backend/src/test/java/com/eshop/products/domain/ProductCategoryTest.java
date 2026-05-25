package com.eshop.products.domain;

import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.SerializationFeature;
import org.assertj.core.api.Assertions;
import org.junit.jupiter.api.Test;

import static org.assertj.core.api.Assertions.as;
import static org.assertj.core.api.Assertions.assertThat;

class ProductCategoryTest {

    private final ObjectMapper mapper = buildMapper();

    private static ObjectMapper buildMapper() {
        var m = new ObjectMapper();
        m.configure(SerializationFeature.WRITE_ENUMS_USING_TO_STRING, true);
        m.configure(DeserializationFeature.READ_ENUMS_USING_TO_STRING, true);
        return m;
    }

    @Test
    void fourValues_declaredInOrder() {
        var values = ProductCategory.values();

        assertThat(values).containsExactly(
                ProductCategory.Laptops,
                ProductCategory.Phones,
                ProductCategory.Tablets,
                ProductCategory.Accessories
        );

    }

    @Test
    void serialises_laptops_asPascalCase() throws Exception {
        String json = mapper.writeValueAsString(ProductCategory.Laptops);

        assertThat(json).isEqualTo("\"Laptops\"");
    }

    @Test
    void serialises_phones_asPascalCase() throws Exception {
        assertThat(mapper.writeValueAsString(ProductCategory.Phones)).isEqualTo("\"Phones\"");
    }

    @Test
    void serialises_tablets_asPascalCase() throws Exception {
        assertThat(mapper.writeValueAsString(ProductCategory.Tablets)).isEqualTo("\"Tablets\"");
    }

    @Test
    void serialises_accessories_asPascalCase() throws Exception {
        assertThat(mapper.writeValueAsString(ProductCategory.Accessories)).isEqualTo("\"Accessories\"");
    }

    @Test
    void deserialises_laptops_fromPascalCase() throws Exception {
        assertThat(mapper.readValue("\"Laptops\"", ProductCategory.class)).isEqualTo(ProductCategory.Laptops);
    }
}
