package ssau.vkr.dto;

import lombok.Data;

import java.time.LocalDate;
import java.util.List;

@Data
public class DailySummaryDto {

    private LocalDate date;
    private Double totalCalories;
    private Double totalProtein;
    private Double totalFat;
    private Double totalCarbs;
    private Double caloriesGoal;
    private List<FoodEntryResponse> entries;
    // Геттеры и сеттеры
    public LocalDate getDate() { return date; }
    public void setDate(LocalDate date) { this.date = date; }

    public Double getTotalCalories() { return totalCalories; }
    public void setTotalCalories(Double totalCalories) { this.totalCalories = totalCalories; }

    public Double getTotalProtein() { return totalProtein; }
    public void setTotalProtein(Double totalProtein) { this.totalProtein = totalProtein; }

    public Double getTotalFat() { return totalFat; }
    public void setTotalFat(Double totalFat) { this.totalFat = totalFat; }

    public Double getTotalCarbs() { return totalCarbs; }
    public void setTotalCarbs(Double totalCarbs) { this.totalCarbs = totalCarbs; }

    public Double getCaloriesGoal() { return caloriesGoal; }
    public void setCaloriesGoal(Double caloriesGoal) { this.caloriesGoal = caloriesGoal; }

    public List<FoodEntryResponse> getEntries() { return entries; }
    public void setEntries(List<FoodEntryResponse> entries) { this.entries = entries; }
}