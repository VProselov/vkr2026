package ssau.vkr.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "weight_log")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class WeightLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(name = "weight_kg")
    private Double weightKg;

    @Column(name = "measured_date", nullable = false)
    private LocalDate measuredDate;

    @Column(name = "created_at")
    private LocalDateTime createdAt = LocalDateTime.now();
    // ==================== ГЕТТЕРЫ И СЕТТЕРЫ ====================

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }

    public Double getWeightKg() { return weightKg; }
    public void setWeightKg(Double weightKg) { this.weightKg = weightKg; }

    public LocalDate getMeasuredDate() { return measuredDate; }
    public void setMeasuredDate(LocalDate measuredDate) { this.measuredDate = measuredDate; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}