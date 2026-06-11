package ssau.vkr.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import ssau.vkr.dto.UserProfileRequest;
import ssau.vkr.dto.UserRegisterRequest;
import ssau.vkr.entity.User;
import ssau.vkr.entity.UserProfile;
import ssau.vkr.service.UserService;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:4200")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }




    @GetMapping("/{id}/profile")
    public ResponseEntity<UserProfile> getProfile(@PathVariable Long id) {
        return ResponseEntity.ok(userService.getUserProfile(id));
    }

    @PutMapping("/{id}/profile")
    public ResponseEntity<UserProfile> updateProfile(@PathVariable Long id,
                                                     @RequestBody UserProfileRequest request) {
        UserProfile updated = userService.updateProfile(id, request);
        return ResponseEntity.ok(updated);
    }
}