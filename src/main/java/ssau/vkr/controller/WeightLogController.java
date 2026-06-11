package ssau.vkr.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import ssau.vkr.entity.WeightLog;
import ssau.vkr.service.WeightLogService;

import java.util.List;

@RestController
@RequestMapping("/api/weight")
@CrossOrigin(origins = "http://localhost:4200")
public class WeightLogController {

    private final WeightLogService weightLogService;

    public WeightLogController(WeightLogService weightLogService) {
        this.weightLogService = weightLogService;
    }

    @PostMapping
    public ResponseEntity<WeightLog> addWeight(
            @RequestParam Long userId,
            @RequestParam Double weightKg) {

        WeightLog log = weightLogService.addWeight(userId, weightKg);
        return ResponseEntity.ok(log);
    }

    @GetMapping("/history")
    public ResponseEntity<List<WeightLog>> getWeightHistory(@RequestParam Long userId) {
        return ResponseEntity.ok(weightLogService.getWeightHistory(userId));
    }
}