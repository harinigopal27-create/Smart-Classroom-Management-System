
package com.smartclassroom.service;

import java.util.List;

import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import com.smartclassroom.model.Feedback;
import com.smartclassroom.repository.FeedbackRepository;

@Service
public class FeedbackService {

    private final FeedbackRepository feedbackRepository;

    public FeedbackService(FeedbackRepository feedbackRepository) {
        this.feedbackRepository = feedbackRepository;
    }

    // Get All Feedback
    public List<Feedback> getAllFeedback() {
        return feedbackRepository.findAll(
                Sort.by(Sort.Direction.DESC, "id")
        );
    }

    // Submit Feedback
    public Feedback addFeedback(Feedback feedback) {
        if (feedback.getStatus() == null || feedback.getStatus().isBlank()) {
            feedback.setStatus("Pending");
        }

        return feedbackRepository.save(feedback);
    }

    // Get Feedback By ID
    public Feedback getFeedbackById(Long id) {
        return feedbackRepository.findById(id).orElse(null);
    }

    // Update Feedback
    public Feedback updateFeedback(Long id, Feedback feedback) {

        Feedback existing = feedbackRepository.findById(id).orElse(null);

        if (existing != null) {
            existing.setStudentName(feedback.getStudentName());
            existing.setDepartment(feedback.getDepartment());
            existing.setCategory(feedback.getCategory());
            existing.setRating(feedback.getRating());
            existing.setComments(feedback.getComments());
            existing.setSubmissionDate(feedback.getSubmissionDate());
            existing.setStatus(feedback.getStatus());

            return feedbackRepository.save(existing);
        }

        return null;
    }

    // Delete Feedback
    public void deleteFeedback(Long id) {
        feedbackRepository.deleteById(id);
    }
}
