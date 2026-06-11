package ssau.vkr.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import ssau.vkr.entity.User;
import ssau.vkr.entity.WeightLog;
import ssau.vkr.repository.WeightLogRepository;

import java.time.LocalDate;
import java.util.List;

@Service
public class WeightLogService {

    private final WeightLogRepository weightLogRepository;

    public WeightLogService(WeightLogRepository weightLogRepository) {
        this.weightLogRepository = weightLogRepository;
    }

    @Transactional
    public WeightLog addWeight(Long userId, Double weightKg) {
        WeightLog log = new WeightLog();
        User user = new User();
        user.setId(userId);
        log.setUser(user);
        log.setWeightKg(weightKg);
        log.setMeasuredDate(LocalDate.now());

        return weightLogRepository.save(log);
    }

    public List<WeightLog> getWeightHistory(Long userId) {
        return weightLogRepository.findByUserIdOrderByMeasuredDateDesc(userId);
    }
}