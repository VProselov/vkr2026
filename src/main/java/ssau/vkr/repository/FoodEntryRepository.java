package ssau.vkr.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import ssau.vkr.entity.FoodEntry;

import java.time.LocalDate;
import java.util.List;

public interface FoodEntryRepository extends JpaRepository<FoodEntry, Long> {

    List<FoodEntry> findByUserIdAndEntryDate(Long userId, LocalDate entryDate);

    @Query("SELECT f FROM FoodEntry f WHERE f.user.id = :userId AND f.entryDate BETWEEN :startDate AND :endDate")
    List<FoodEntry> findByUserIdAndEntryDateBetween(Long userId, LocalDate startDate, LocalDate endDate);

    Long countByUserIdAndEntryDate(Long userId, LocalDate entryDate);
}