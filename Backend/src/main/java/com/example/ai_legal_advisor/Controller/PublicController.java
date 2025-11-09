package com.example.ai_legal_advisor.Controller;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.ai_legal_advisor.Model.User;
import com.example.ai_legal_advisor.Services.UserDetailsServiceImpls;
import com.example.ai_legal_advisor.Services.UserServices;
import com.example.ai_legal_advisor.Utilis.JwtUtil;

import java.util.HashMap;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

@RestController
@RequestMapping("/public")
public class PublicController {

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private UserDetailsServiceImpls userDetailsService;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private UserServices userService;

    // -------------------- SIGNUP --------------------
    @PostMapping("/signup")
    public ResponseEntity<Map<String, Object>> signup(@RequestBody User userData) {
        Map<String, Object> response = new HashMap<>();
        try {
            User saved = userService.saveNewUser(userData);
            response.put("status", "success");
            response.put("message", "User created successfully");
            response.put("username", saved.getUsername());
            return ResponseEntity.status(HttpStatus.CREATED).body(response);
        } catch (Exception e) {
            response.put("status", "error");
            response.put("message", "Signup failed: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);
        }
    }

    // -------------------- LOGIN --------------------
    @PostMapping("/login")
    public ResponseEntity<Map<String, Object>> login(@RequestBody User user) {
        Map<String, Object> response = new HashMap<>();
        try {
            authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(user.getUsername(), user.getPassword())
            );

            UserDetails userDetails = userDetailsService.loadUserByUsername(user.getUsername());
            String jwt = jwtUtil.generateToken(userDetails.getUsername());

            response.put("status", "success");
            response.put("token", jwt);
            response.put("username", user.getUsername());
            response.put("message", "Login successful");

            return new ResponseEntity<>(response, HttpStatus.OK);

        } catch (Exception e) {
            System.err.println("Exception occurred during login: " + e.getMessage());
            response.put("status", "error");
            response.put("message", "Incorrect username or password");
            return new ResponseEntity<>(response, HttpStatus.UNAUTHORIZED);
        }
    }
}
