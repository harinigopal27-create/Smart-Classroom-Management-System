
package com.smartclassroom.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.smartclassroom.model.Feedback;

public interface FeedbackRepository extends JpaRepository<Feedback, Long> {

}
