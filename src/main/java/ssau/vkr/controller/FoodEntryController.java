package ssau.vkr.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import ssau.vkr.dto.FoodEntryRequest;
import ssau.vkr.dto.FoodEntryResponse;
import ssau.vkr.service.FoodEntryService;
import ssau.vkr.entity.FoodEntry;
import java.util.List;

@RestController
@RequestMapping("/api/food-entries")
@CrossOrigin(origins = "http://localhost:4200")
public class FoodEntryController {

    private final FoodEntryService foodEntryService;

    public FoodEntryController(FoodEntryService foodEntryService) {
        this.foodEntryService = foodEntryService;
    }

    @PostMapping
    public ResponseEntity<FoodEntryResponse> addEntry(@RequestParam Long userId,
                                                      @RequestBody FoodEntryRequest request) {
        var entry = foodEntryService.addEntry(userId, request);
        FoodEntryResponse response = convertToResponse(entry);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/today")
    public ResponseEntity<List<FoodEntryResponse>> getToday(@RequestParam Long userId) {
        return ResponseEntity.ok(foodEntryService.getTodayEntries(userId));
    }
    private FoodEntryResponse convertToResponse(FoodEntry entry) {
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