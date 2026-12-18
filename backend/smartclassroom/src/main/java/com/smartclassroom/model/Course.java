package com.smartclassroom.model;


import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;



@Entity
@Table(name="courses")
public class Course {



    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;



    private String courseCode;



    private String courseName;



    private String department;



    private String faculty;



    private String duration;



    private int credits;





    // Default Constructor

    public Course(){

    }






    // Getters and Setters


    public Long getId(){

        return id;

    }


    public void setId(Long id){

        this.id=id;

    }






    public String getCourseCode(){

        return courseCode;

    }


    public void setCourseCode(String courseCode){

        this.courseCode=courseCode;

    }






    public String getCourseName(){

        return courseName;

    }


    public void setCourseName(String courseName){

        this.courseName=courseName;

    }






    public String getDepartment(){

        return department;

    }


    public void setDepartment(String department){

        this.department=department;

    }






    public String getFaculty(){

        return faculty;

    }


    public void setFaculty(String faculty){

        this.faculty=faculty;

    }






    public String getDuration(){

        return duration;

    }


    public void setDuration(String duration){

        this.duration=duration;

    }






    public int getCredits(){

        return credits;

    }


    public void setCredits(int credits){

        this.credits=credits;

    }


}