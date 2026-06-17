package com.healthcare.Model;

public class Patient {
    private int patientId;
    private String firstName;
    private String lastName;
    private String dob;
    private String gender;
    private String phone;
    private String email;
    
    public Patient(int patientId, String firstName, String lastName, String dob,
                   String gender, String phone, String email) {
        this.patientId = patientId;
        this.firstName = firstName;
        this.lastName = lastName;
        this.dob = dob;
        this.gender = gender;
        this.phone = phone;
        this.email = email;
    }
    
    // Getters
    public int getPatientId() { return patientId; }
    public String getFirstName() { return firstName; }
    public String getLastName() { return lastName; }
    public String getDob() { return dob; }
    public String getGender() { return gender; }
    public String getPhone() { return phone; }
    public String getEmail() { return email; }
    
    // Convert to JSON
    public String toJson() {
        return "{\"patientId\":" + patientId + 
            ",\"firstName\":\"" + firstName + "\"" +
            ",\"lastName\":\"" + lastName + "\"" +
            ",\"dob\":\"" + dob + "\"" +
            ",\"gender\":\"" + gender + "\"" +
            ",\"phone\":\"" + phone + "\"" +
            ",\"email\":\"" + email + "\"}";
    }
}