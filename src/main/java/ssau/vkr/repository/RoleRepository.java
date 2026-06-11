package ssau.vkr.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import ssau.vkr.entity.Role;

import java.util.Optional;


public interface RoleRepository extends JpaRepository<Role, Long> {
    Optional<Role> findByName(String name);
}