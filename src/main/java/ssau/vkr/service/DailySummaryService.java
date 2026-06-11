package ssau.vkr.service;

import org.springframework.stereotype.Service;
import ssau.vkr.dto.DailySummaryDto;
import ssau.vkr.dto.FoodEntryResponse;
import ssau.vkr.repository.FoodEntryRepository;

import java.time.LocalDate;
import java.util.List;

@Service
public class DailySummaryService {

    private final FoodEntryRepository foodEntryRepository;

    public DailySummaryService(FoodEntryRepository foodEntryRepository) {
        this.foodEntryRepository = foodEntryRepository;
    }

    public DailySummaryDto getDailySummary(Long userId, LocalDate date) {
        List<FoodEntryResponse> entries = foodEntryRepository.findByUserIdAndEntryDate(userId, date)
                .stream()
                .map(entry -> {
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
                })
                .toList();

        double totalCalories = entries.stream().mapToDouble(FoodEntryResponse::getCalories).sum();
        double totalProtein = entries.stream().mapToDouble(FoodEntryResponse::getProtein).sum();
        double totalFat = entries.stream().mapToDouble(FoodEntryResponse::getFat).sum();
        double totalCarbs = entries.stream().mapToDouble(FoodEntryResponse::getCarbs).sum();

        DailySummaryDto summary = new DailySummaryDto();
        summary.setDate(date);
        summary.setTotalCalories(totalCalories);
        summary.setTotalProtein(totalProtein);
        summary.setTotalFat(totalFat);
        summary.setTotalCarbs(totalCarbs);
        summary.setEntries(entries);

        return summary;
    }
}