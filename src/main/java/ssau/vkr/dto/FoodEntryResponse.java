package ssau.vkr.dto;

import lombok.Data;

import java.time.LocalDate;

@Data
public class FoodEntryResponse {

    private Long id;
    private Long productId;
    private String productName;
    private String mealType;
    private Double weightGrams;
    private Double calories;
    private Double protein;
    private Double fat;
    private Double carbs;
    private LocalDate entryDate;

    public void setProtein(Double protein) {
        this.protein = protein;
    }

    public Double getProtein() {
        return protein;
    }

    public void setCalories(Double calories) {
        this.calories = calories;
    }

    public Double getCalories() {
        return calories;
    }

    public void setWeightGrams(Double weightGrams) {
        this.weightGrams = weightGrams;
    }

    public Double getWeightGrams() {
        return weightGrams;
    }

    public void setMealType(String mealType) {
        this.mealType = mealType;
    }

    public String getMealType() {
        return mealType;
    }

    public void setProductName(String productName) {
        this.productName = productName;
    }

    public String getProductName() {
        return productName;
    }

    public void setProductId(Long productId) {
        this.productId = productId;
    }

    public Long getProductId() {
        return productId;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getId() {
        return id;
    }

    public void setFat(Double fat) {
        this.fat = fat;
    }

    public Double getFat() {
        return fat;
    }

    public void setCarbs(Double carbs) {
        this.carbs = carbs;
    }

    public Double getCarbs() {
        return carbs;
    }

    public void setEntryDate(LocalDate entryDate) {
        this.entryDate = entryDate;
    }

    public LocalDate getEntryDate() {
        return entryDate;
    }
}