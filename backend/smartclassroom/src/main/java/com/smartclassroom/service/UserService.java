package com.smartclassroom.service;

import com.smartclassroom.model.User;
import com.smartclassroom.repository.UserRepository;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserService {

    private final UserRepository repository;


    public UserService(UserRepository repository) {
        this.repository = repository;
    }


    public User saveUser(User user) {
        return repository.save(user);
    }


    public List<User> getAllUsers() {
        return repository.findAll();
    }


    public User getUserById(Long id) {
        return repository.findById(id).orElse(null);
    }


    public void deleteUser(Long id) {
        repository.deleteById(id);
    }
}