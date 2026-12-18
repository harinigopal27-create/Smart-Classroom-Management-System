package com.smartclassroom.controller;

import com.smartclassroom.model.Report;
import com.smartclassroom.service.ReportService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/reports")
@CrossOrigin(origins = "*")
public class ReportController {

    @Autowired
    private ReportService reportService;

    // ===========================
    // GET ALL REPORTS
    // ===========================

    @GetMapping
    public List<Report> getAllReports() {
        return reportService.getAllReports();
    }

    // ===========================
    // GET REPORT BY ID
    // ===========================

    @GetMapping("/{id}")
    public Report getReportById(@PathVariable Long id) {
        return reportService.getReportById(id);
    }

    // ===========================
    // SAVE REPORT
    // ===========================

    @PostMapping
    public Report saveReport(@RequestBody Report report) {
        return reportService.saveReport(report);
    }

    // ===========================
    // UPDATE REPORT
    // ===========================

    @PutMapping("/{id}")
    public Report updateReport(@PathVariable Long id,
                               @RequestBody Report report) {
        return reportService.updateReport(id, report);
    }

    // ===========================
    // DELETE REPORT
    // ===========================

    @DeleteMapping("/{id}")
    public void deleteReport(@PathVariable Long id) {
        reportService.deleteReport(id);
    }

}
