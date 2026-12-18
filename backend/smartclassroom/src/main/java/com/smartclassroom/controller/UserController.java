package com.smartclassroom.controller;

import com.smartclassroom.model.User;
import com.smartclassroom.service.UserService;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
@CrossOrigin("*")
public class UserController {

    private final UserService service;


    public UserController(UserService service) {
        this.service = service;
    }


    // Add User
    @PostMapping
    public User addUser(@RequestBody User user) {
        return service.saveUser(user);
    }


    // Get All Users
    @GetMapping
    public List<User> getAllUsers() {
        return service.getAllUsers();
    }


    // Get User By ID
    @GetMapping("/{id}")
    public User getUser(@PathVariable Long id) {
        return service.getUserById(id);
    }


    // Delete User
    @DeleteMapping("/{id}")
    public String deleteUser(@PathVariable Long id) {
        service.deleteUser(id);
        return "User Deleted Successfully";
    }
}