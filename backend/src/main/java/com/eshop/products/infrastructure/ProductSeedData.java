package com.eshop.products.infrastructure;

import com.eshop.products.domain.Product;
import com.eshop.products.domain.ProductCategory;
import com.eshop.products.domain.ProductId;
import com.eshop.products.domain.StockStatus;

import java.math.BigDecimal;
import java.util.List;

public class ProductSeedData {

    public static List<Product> getSeed() {
        return List.of(
                new Product(ProductId.of(1), "ProBook 15", "HP", "Business laptop with long battery life.", new BigDecimal("899.99"), ProductCategory.Laptops, StockStatus.InStock, "/images/product-01.jpg"),
                new Product(ProductId.of(2), "XPS 13", "Dell", "Premium ultrabook with InfinityEdge display.", new BigDecimal("1199.99"), ProductCategory.Laptops, StockStatus.InStock, "/images/product-02.jpg"),
                new Product(ProductId.of(3), "MacBook Air M3", "Apple", "Fanless design with Apple Silicon performance.", new BigDecimal("1299.99"), ProductCategory.Laptops, StockStatus.InStock, "/images/product-03.jpg"),
                new Product(ProductId.of(4), "ThinkPad X1 Carbon", "Lenovo", "Ultra-light business laptop built to MIL-SPEC.", new BigDecimal("1549.00"), ProductCategory.Laptops, StockStatus.OutOfStock, "/images/product-04.jpg"),
                new Product(ProductId.of(5), "VivoBook 14", "Asus", "Everyday laptop with vibrant NanoEdge display.", new BigDecimal("649.99"), ProductCategory.Laptops, StockStatus.InStock, "/images/product-05.jpg"),
                new Product(ProductId.of(6), "iPhone 15", "Apple", "Dynamic Island, 48MP camera, USB-C.", new BigDecimal("999.00"), ProductCategory.Phones, StockStatus.InStock, "/images/product-06.jpg"),
                new Product(ProductId.of(7), "Galaxy S24", "Samsung", "Galaxy AI with powerful Snapdragon processor.", new BigDecimal("849.00"), ProductCategory.Phones, StockStatus.InStock, "/images/product-07.jpg"),
                new Product(ProductId.of(8), "Pixel 8", "Google", "Google's best camera phone with Tensor G3.", new BigDecimal("699.00"), ProductCategory.Phones, StockStatus.InStock, "/images/product-08.jpg"),
                new Product(ProductId.of(9), "Find X6", "OPPO", "Hasselblad co-engineered camera system.", new BigDecimal("579.00"), ProductCategory.Phones, StockStatus.OutOfStock, "/images/product-09.jpg"),
                new Product(ProductId.of(10), "OnePlus 12", "OnePlus", "Hasselblad tuned 50MP triple camera.", new BigDecimal("699.99"), ProductCategory.Phones, StockStatus.InStock, "/images/product-10.jpg"),
                new Product(ProductId.of(11), "iPad Air", "Apple", "M2 chip, 10.9-inch Liquid Retina display.", new BigDecimal("749.00"), ProductCategory.Tablets, StockStatus.InStock, "/images/product-11.jpg"),
                new Product(ProductId.of(12), "Galaxy Tab S9", "Samsung", "IP68-rated Android tablet with S Pen.", new BigDecimal("799.00"), ProductCategory.Tablets, StockStatus.InStock, "/images/product-12.jpg"),
                new Product(ProductId.of(13), "Surface Pro 9", "Microsoft", "2-in-1 tablet with Intel Core i5 processor.", new BigDecimal("1099.99"), ProductCategory.Tablets, StockStatus.InStock, "/images/product-13.jpg"),
                new Product(ProductId.of(14), "Fire HD 10", "Amazon", "10-inch Full HD display, 3GB RAM, 32GB storage.", new BigDecimal("149.99"), ProductCategory.Tablets, StockStatus.OutOfStock, "/images/product-14.jpg"),
                new Product(ProductId.of(15), "iPad Mini 6", "Apple", "8.3-inch Liquid Retina, A15 Bionic chip.", new BigDecimal("499.00"), ProductCategory.Tablets, StockStatus.InStock, "/images/product-15.jpg"),
                new Product(ProductId.of(16), "AirPods Pro 2", "Apple", "Active Noise Cancellation, Adaptive Transparency.", new BigDecimal("249.00"), ProductCategory.Accessories, StockStatus.InStock, "/images/product-16.jpg"),
                new Product(ProductId.of(17), "MX Master 3S", "Logitech", "Advanced wireless mouse, 8K DPI, quiet clicks.", new BigDecimal("99.99"), ProductCategory.Accessories, StockStatus.InStock, "/images/product-17.jpg"),
                new Product(ProductId.of(18), "WH-1000XM5", "Sony", "Industry-leading noise cancelling headphones.", new BigDecimal("349.00"), ProductCategory.Accessories, StockStatus.InStock, "/images/product-18.jpg"),
                new Product(ProductId.of(19), "Anker 65W Charger", "Anker", "Compact 65W USB-C GaN charger.", new BigDecimal("39.99"), ProductCategory.Accessories, StockStatus.OutOfStock, "/images/product-19.jpg"),
                new Product(ProductId.of(20), "USB-C Hub 7-in-1", "Satechi", "7-port hub: HDMI, USB-A, SD card, USB-C PD.", new BigDecimal("79.99"), ProductCategory.Accessories, StockStatus.InStock, "/images/product-20.jpg")
        );
    }
}
