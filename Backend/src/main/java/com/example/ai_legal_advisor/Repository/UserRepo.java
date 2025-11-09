package com.example.ai_legal_advisor.Repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.example.ai_legal_advisor.Model.User;

@Repository
public interface UserRepo extends MongoRepository<User, String> {
    User findByUsername(String username);

    boolean existsByUsername(String username);
}
