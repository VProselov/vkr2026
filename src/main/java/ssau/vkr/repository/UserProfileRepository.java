package ssau.vkr.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import ssau.vkr.entity.UserProfile;

public interface UserProfileRepository extends JpaRepository<UserProfile, Long> {
}