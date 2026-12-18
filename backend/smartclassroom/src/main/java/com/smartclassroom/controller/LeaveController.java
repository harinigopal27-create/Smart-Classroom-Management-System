package com.smartclassroom.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.smartclassroom.model.Leave;
import com.smartclassroom.service.LeaveService;

@RestController
@RequestMapping("/api/leaves")
@CrossOrigin(origins = "*")
public class LeaveController {

    private final LeaveService leaveService;

    public LeaveController(LeaveService leaveService) {
        this.leaveService = leaveService;
    }

    @GetMapping
    public List<Leave> getAllLeaves() {
        return leaveService.getAllLeaves();
    }

    @PostMapping
    public Leave addLeave(@RequestBody Leave leave) {
        return leaveService.addLeave(leave);
    }

    @GetMapping("/{id}")
    public Leave getLeave(@PathVariable Long id) {
        return leaveService.getLeaveById(id);
    }

    @PutMapping("/{id}")
    public Leave updateLeave(@PathVariable Long id,
                             @RequestBody Leave leave) {

        return leaveService.updateLeave(id, leave);
    }

    @DeleteMapping("/{id}")
    public String deleteLeave(@PathVariable Long id) {

        leaveService.deleteLeave(id);

        return "Leave deleted successfully";
    }
}
