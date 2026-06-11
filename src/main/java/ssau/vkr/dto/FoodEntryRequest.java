package ssau.vkr.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.Data;

@Data
public class FoodEntryRequest {

    @NotNull
    private Long productId;

    @NotNull
    private String mealType; // BREAKFAST, LUNCH, DINNER, SNACK

    @Positive
    private Double weightGrams;
    public Long getProductId() { return productId; }
    public void setProductId(Long productId) { this.productId = productId; }

    public String getMealType() { return mealType; }
    public void setMealType(String mealType) { this.mealType = mealType; }

    public Double getWeightGrams() { return weightGrams; }
    public void setWeightGrams(Double weightGrams) { this.weightGrams = weightGrams; }
}