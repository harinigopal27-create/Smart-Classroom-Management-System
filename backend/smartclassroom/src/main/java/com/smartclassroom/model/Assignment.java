package com.smartclassroom.model;

import jakarta.persistence.*;

@Entity
@Table(name = "assignments")
public class Assignment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String studentName;

    private String department;

    private String assignment1;

    private String status1;

    private String assignment2;

    private String status2;

    private String assignment3;

    private String status3;

    public Assignment() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getStudentName() {
        return studentName;
    }

    public void setStudentName(String studentName) {
        this.studentName = studentName;
    }

    public String getDepartment() {
        return department;
    }

    public void setDepartment(String department) {
        this.department = department;
    }

    public String getAssignment1() {
        return assignment1;
    }

    public void setAssignment1(String assignment1) {
        this.assignment1 = assignment1;
    }

    public String getStatus1() {
        return status1;
    }

    public void setStatus1(String status1) {
        this.status1 = status1;
    }

    public String getAssignment2() {
        return assignment2;
    }

    public void setAssignment2(String assignment2) {
        this.assignment2 = assignment2;
    }

    public String getStatus2() {
        return status2;
    }

    public void setStatus2(String status2) {
        this.status2 = status2;
    }

    public String getAssignment3() {
        return assignment3;
    }

    public void setAssignment3(String assignment3) {
        this.assignment3 = assignment3;
    }

    public String getStatus3() {
        return status3;
    }

    public void setStatus3(String status3) {
        this.status3 = status3;
    }
}