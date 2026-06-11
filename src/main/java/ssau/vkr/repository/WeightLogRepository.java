package ssau.vkr.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import ssau.vkr.entity.WeightLog;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface WeightLogRepository extends JpaRepository<WeightLog, Long> {

    List<WeightLog> findByUserIdOrderByMeasuredDateDesc(Long userId);

    Optional<WeightLog> findByUserIdAndMeasuredDate(Long userId, LocalDate measuredDate);
}