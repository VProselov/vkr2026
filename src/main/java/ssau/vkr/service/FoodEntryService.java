package ssau.vkr.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import ssau.vkr.dto.FoodEntryRequest;
import ssau.vkr.dto.FoodEntryResponse;
import ssau.vkr.entity.FoodEntry;
import ssau.vkr.entity.Product;
import ssau.vkr.entity.User;
import ssau.vkr.repository.FoodEntryRepository;
import ssau.vkr.repository.ProductRepository;

import java.time.LocalDate;
import java.util.List;

@Service
public class FoodEntryService {

    private final FoodEntryRepository foodEntryRepository;
    private final ProductRepository productRepository;

    public FoodEntryService(FoodEntryRepository foodEntryRepository, ProductRepository productRepository) {
        this.foodEntryRepository = foodEntryRepository;
        this.productRepository = productRepository;
    }

    @Transactional
    public FoodEntry addEntry(Long userId, FoodEntryRequest request) {
        Product product = productRepository.findById(request.getProductId())
                .orElseThrow(() -> new RuntimeException("Продукт не найден"));

        FoodEntry entry = new FoodEntry();
        User user = new User();
        user.setId(userId);
        entry.setUser(user);
        entry.setProduct(product);
        entry.setEntryDate(LocalDate.now());
        entry.setMealType(request.getMealType());
        entry.setWeightGrams(request.getWeightGrams());

        // Автоматический расчёт нутриентов
        double factor = request.getWeightGrams() / 100.0;
        entry.setCalories(product.getCaloriesPer100g() * factor);
        entry.setProtein(product.getProteinPer100g() * factor);
        entry.setFat(product.getFatPer100g() * factor);
        entry.setCarbs(product.getCarbsPer100g() * factor);

        return foodEntryRepository.save(entry);
    }

    public List<FoodEntryResponse> getTodayEntries(Long userId) {
        return foodEntryRepository.findByUserIdAndEntryDate(userId, LocalDate.now())
                .stream()
                .map(this::toResponse)
                .toList();
    }

    private FoodEntryResponse toResponse(FoodEntry entry) {
        FoodEntryResponse dto = new FoodEntryResponse();
        dto.setId(entry.getId());
        dto.setProductId(entry.getProduct().getId());
        dto.setProductName(entry.getProduct().getName());
        dto.setMealType(entry.getMealType());
        dto.setWeightGrams(entry.getWeightGrams());
        dto.setCalories(entry.getCalories());
        dto.setProtein(entry.getProtein());
        dto.setFat(entry.getFat());
        dto.setCarbs(entry.getCarbs());
        dto.setEntryDate(entry.getEntryDate());
        return dto;
    }
}