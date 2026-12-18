package com.smartclassroom.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.smartclassroom.model.Timetable;
import com.smartclassroom.service.TimetableService;

@RestController
@RequestMapping("/api/timetable")
@CrossOrigin(origins = "*")
public class TimetableController {

    private final TimetableService timetableService;

    public TimetableController(TimetableService timetableService) {
        this.timetableService = timetableService;
    }

    // GET ALL TIMETABLE

    @GetMapping
    public List<Timetable> getAllTimetable() {
        return timetableService.getAllTimetable();
    }

    // ADD TIMETABLE

    @PostMapping
    public Timetable addTimetable(@RequestBody Timetable timetable) {
        return timetableService.addTimetable(timetable);
    }

    // GET TIMETABLE BY ID

    @GetMapping("/{id}")
    public Timetable getTimetableById(@PathVariable Long id) {
        return timetableService.getTimetableById(id);
    }

    // UPDATE TIMETABLE

    @PutMapping("/{id}")
    public Timetable updateTimetable(
            @PathVariable Long id,
            @RequestBody Timetable timetable) {

        return timetableService.updateTimetable(id, timetable);
    }

    // DELETE TIMETABLE

    @DeleteMapping("/{id}")
    public String deleteTimetable(@PathVariable Long id) {

        timetableService.deleteTimetable(id);

        return "Timetable deleted successfully";
    }
}