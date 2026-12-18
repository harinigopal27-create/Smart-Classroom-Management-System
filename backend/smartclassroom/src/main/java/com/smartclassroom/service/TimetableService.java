package com.smartclassroom.service;

import java.util.List;

import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import com.smartclassroom.model.Timetable;
import com.smartclassroom.repository.TimetableRepository;

@Service
public class TimetableService {

    private final TimetableRepository timetableRepository;

    public TimetableService(TimetableRepository timetableRepository) {
        this.timetableRepository = timetableRepository;
    }

    // ============================
    // Get All Timetable Records (FIXED ORDER)
    // ============================

    public List<Timetable> getAllTimetable() {

        return timetableRepository.findAll(
                Sort.by(Sort.Direction.ASC, "id")
        );

    }

    // ============================
    // Add Timetable
    // ============================

    public Timetable addTimetable(Timetable timetable) {
        return timetableRepository.save(timetable);
    }

    // ============================
    // Get Timetable By ID
    // ============================

    public Timetable getTimetableById(Long id) {
        return timetableRepository.findById(id).orElse(null);
    }

    // ============================
    // Update Timetable
    // ============================

    public Timetable updateTimetable(Long id, Timetable timetable) {

        Timetable existing = timetableRepository.findById(id).orElse(null);

        if (existing != null) {

            existing.setDay(timetable.getDay());
            existing.setSubject(timetable.getSubject());
            existing.setFaculty(timetable.getFaculty());
            existing.setRoom(timetable.getRoom());
            existing.setTime(timetable.getTime());

            return timetableRepository.save(existing);
        }

        return null;
    }

    // ============================
    // Delete Timetable
    // ============================

    public void deleteTimetable(Long id) {
        timetableRepository.deleteById(id);
    }

}