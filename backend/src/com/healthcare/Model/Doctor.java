package com.healthcare.Model;

import java.util.ArrayList;
import java.util.List;

public class Doctor {
    private int doctorId;
    private String firstName;
    private String lastName;
    private String specialization;
    private String phone;
    private String email;
    private String schedule;
    private int experienceYears;
    private double rating;
    
    public Doctor(int doctorId, String firstName, String lastName, String specialization,
                  String phone, String email, String schedule, int experienceYears, double rating) {
        this.doctorId = doctorId;
        this.firstName = firstName;
        this.lastName = lastName;
        this.specialization = specialization;
        this.phone = phone;
        this.email = email;
        this.schedule = schedule;
        this.experienceYears = experienceYears;
        this.rating = rating;
    }
    
    // Getters
    public int getDoctorId() { return doctorId; }
    public String getFirstName() { return firstName; }
    public String getLastName() { return lastName; }
    public String getSpecialization() { return specialization; }
    public String getPhone() { return phone; }
    public String getEmail() { return email; }
    public String getSchedule() { return schedule; }
    public int getExperienceYears() { return experienceYears; }
    public double getRating() { return rating; }
    
    // Convert to JSON
    public String toJson() {
        return "{\"doctorId\":" + doctorId + 
            ",\"firstName\":\"" + firstName + "\"" +
            ",\"lastName\":\"" + lastName + "\"" +
            ",\"specialization\":\"" + specialization + "\"" +
            ",\"phone\":\"" + phone + "\"" +
            ",\"email\":\"" + email + "\"" +
            ",\"schedule\":\"" + schedule + "\"" +
            ",\"experienceYears\":" + experienceYears +
            ",\"rating\":" + rating + "}";
    }
}