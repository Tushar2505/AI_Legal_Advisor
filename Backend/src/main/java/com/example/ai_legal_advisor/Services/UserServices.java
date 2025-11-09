package com.example.ai_legal_advisor.Services;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.example.ai_legal_advisor.Model.User;
import com.example.ai_legal_advisor.Repository.UserRepo;

import org.springframework.beans.factory.annotation.Autowired;

@Service
public class UserServices {
    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private UserRepo userRepository;

    public User saveNewUser(User userData) {
        userData.setPassword(passwordEncoder.encode(userData.getPassword()));
        return userRepository.save(userData);
    }
}
