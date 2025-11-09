package com.example.ai_legal_advisor.Controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/health-check")
public class Health_Check {

    @GetMapping("/check")
    ResponseEntity <String> health_check(){
        return ResponseEntity.ok("Programme is running fine");
    }
}
