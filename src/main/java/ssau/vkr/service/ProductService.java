package ssau.vkr.service;

import jakarta.persistence.EntityNotFoundException;
import jakarta.transaction.Transactional;
import org.springframework.stereotype.Service;
import ssau.vkr.dto.ProductCreateRequest;
import ssau.vkr.dto.ProductDto;
import ssau.vkr.entity.Product;
import ssau.vkr.repository.ProductRepository;

import java.util.List;

@Service
public class ProductService {

    private final ProductRepository productRepository;

    public ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    public List<ProductDto> search(String query) {
        return productRepository.findByNameContainingIgnoreCase(query)
                .stream()
                .map(this::toDto)
                .toList();
    }
    public List<ProductDto> getAllStandardProducts() {
        return productRepository.findAllStandardProducts()
                .stream()
                .map(this::toDto)
                .toList();
    }

    private ProductDto toDto(Product p) {
        ProductDto dto = new ProductDto();
        dto.setId(p.getId());
        dto.setName(p.getName());
        dto.setCaloriesPer100g(p.getCaloriesPer100g());
        dto.setProteinPer100g(p.getProteinPer100g());
        dto.setFatPer100g(p.getFatPer100g());
        dto.setCarbsPer100g(p.getCarbsPer100g());
        dto.setCustom(p.isCustom());
        return dto;
    }
    @Transactional
    public ProductDto createProduct(ProductCreateRequest request) {
        Product product = new Product();
        product.setName(request.getName());
        product.setCaloriesPer100g(request.getCaloriesPer100g());
        product.setProteinPer100g(request.getProteinPer100g());
        product.setFatPer100g(request.getFatPer100g());
        product.setCarbsPer100g(request.getCarbsPer100g());
        product.setCustom(false); // добавлено админом = стандартный продукт

        Product saved = productRepository.save(product);
        return toDto(saved);
    }
    @Transactional
    public ProductDto updateProduct(Long id, ProductCreateRequest request) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Product not found with id: " + id));
        product.setName(request.getName());
        product.setCaloriesPer100g(request.getCaloriesPer100g());
        product.setProteinPer100g(request.getProteinPer100g());
        product.setFatPer100g(request.getFatPer100g());
        product.setCarbsPer100g(request.getCarbsPer100g());
        // флаг isCustom остаётся без изменений (администратор правит стандартный продукт)
        Product updated = productRepository.save(product);
        return toDto(updated);
    }
    @Transactional
    public void deleteProduct(Long id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Product not found with id: " + id));
        productRepository.delete(product);
    }

}