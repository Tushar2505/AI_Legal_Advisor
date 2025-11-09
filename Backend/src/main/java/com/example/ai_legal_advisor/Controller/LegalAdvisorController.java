package com.example.ai_legal_advisor.Controller;

import java.nio.charset.StandardCharsets;
import java.util.Map;

import org.springframework.http.*;
import org.springframework.http.converter.StringHttpMessageConverter;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;

@RestController
@RequestMapping("/api")
public class LegalAdvisorController {

    // ---------------- API ENDPOINTS (Python Service URLs) ----------------
    private static final String PYTHON_ADVICE_URL = "http://127.0.0.1:5002/api/advice";
    private static final String PYTHON_PDF_URL = "http://127.0.0.1:5002/api/report";
    private static final String PYTHON_MAP_URL = "http://127.0.0.1:5002/api/nearby_legal_services";

    // ---------------- COMMON METHOD ----------------
    private ResponseEntity<String> forwardRequest(String url, Map<String, String> payload) {
        try {
            RestTemplate restTemplate = new RestTemplate();
            restTemplate.getMessageConverters().add(0, new StringHttpMessageConverter(StandardCharsets.UTF_8));

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            HttpEntity<Map<String, String>> entity = new HttpEntity<>(payload, headers);

            ResponseEntity<String> response = restTemplate.postForEntity(url, entity, String.class);
            return ResponseEntity.status(response.getStatusCode()).body(response.getBody());

        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("{\"error\": \"Failed to connect to Python service: " + e.getMessage() + "\"}");
        }
    }

    // ---------------- /legal-advice ----------------
    @PostMapping("/legal-advice")
    public ResponseEntity<String> getLegalAdvice(@RequestBody Map<String, String> payload) {
        return forwardRequest(PYTHON_ADVICE_URL, payload);
    }

    // ---------------- /report ----------------
    @PostMapping("/report")
    public ResponseEntity<String> generatePdfReport(@RequestBody Map<String, String> payload) {
        return forwardRequest(PYTHON_PDF_URL, payload);
    }

    // ---------------- /nearby-legal-services ----------------
    @GetMapping("/nearby-legal-services")
    public ResponseEntity<String> getNearbyLegalServices(
            @RequestParam(required = false, defaultValue = "court") String query,
            @RequestParam(required = false, defaultValue = "19.0760") String lat,
            @RequestParam(required = false, defaultValue = "72.8777") String lng) {
        try {
            RestTemplate restTemplate = new RestTemplate();
            String url = String.format("%s?query=%s&lat=%s&lng=%s", PYTHON_MAP_URL, query, lat, lng);
            ResponseEntity<String> response = restTemplate.getForEntity(url, String.class);
            return ResponseEntity.status(response.getStatusCode()).body(response.getBody());
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("{\"error\": \"Failed to fetch nearby legal services: " + e.getMessage() + "\"}");
        }
    }

    // ---------------- /ping ----------------
    @GetMapping("/ping")
    public ResponseEntity<String> ping() {
        return ResponseEntity.ok("{\"status\": \"Spring Boot AI Legal Advisor Controller is active\"}");
    }
}
