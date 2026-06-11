package ssau.vkr.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import ssau.vkr.dto.DailySummaryDto;
import ssau.vkr.service.DailySummaryService;

import java.time.LocalDate;

@RestController
@RequestMapping("/api/summary")
@CrossOrigin(origins = "http://localhost:4200")
public class DailySummaryController {

    private final DailySummaryService dailySummaryService;

    public DailySummaryController(DailySummaryService dailySummaryService) {
        this.dailySummaryService = dailySummaryService;
    }

    @GetMapping("/today")
    public ResponseEntity<DailySummaryDto> getTodaySummary(@RequestParam Long userId) {
        LocalDate today = LocalDate.now();
        return ResponseEntity.ok(dailySummaryService.getDailySummary(userId, today));
    }

    @GetMapping("/date")
    public ResponseEntity<DailySummaryDto> getSummaryByDate(@RequestParam Long userId,
                                                            @RequestParam String date) {
        LocalDate localDate = LocalDate.parse(date);
        return ResponseEntity.ok(dailySummaryService.getDailySummary(userId, localDate));
    }
}