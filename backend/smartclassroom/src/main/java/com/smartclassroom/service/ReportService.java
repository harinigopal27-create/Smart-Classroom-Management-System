package com.smartclassroom.service;

import com.smartclassroom.model.Report;
import com.smartclassroom.repository.ReportRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ReportService {

    @Autowired
    private ReportRepository reportRepository;

    // Get All Reports
    public List<Report> getAllReports() {
        return reportRepository.findAll();
    }

    // Get Report By ID
    public Report getReportById(Long id) {
        return reportRepository.findById(id).orElse(null);
    }

    // Save Report
    public Report saveReport(Report report) {
        return reportRepository.save(report);
    }

    // Update Report
    public Report updateReport(Long id, Report report) {

        Report existing = reportRepository.findById(id).orElse(null);

        if (existing != null) {

            existing.setReportName(report.getReportName());
            existing.setDepartment(report.getDepartment());
            existing.setTotalRecords(report.getTotalRecords());
            existing.setGeneratedDate(report.getGeneratedDate());
            existing.setGeneratedTime(report.getGeneratedTime());
            existing.setGeneratedBy(report.getGeneratedBy());
            existing.setStatus(report.getStatus());

            return reportRepository.save(existing);
        }

        return null;
    }

    // Delete Report
    public void deleteReport(Long id) {
        reportRepository.deleteById(id);
    }
}