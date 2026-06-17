package com.healthcare.Controller;

import com.healthcare.Model.Patient;
import java.util.ArrayList;
import java.util.List;

public class PatientController {
    
    private List<Patient> patients;
    
    public PatientController() {
        patients = new ArrayList<>();
        // Add sample patients
        patients.add(new Patient(1, "John", "Doe", "1990-05-15", "Male", 
            "555-0101", "john.doe@email.com"));
        patients.add(new Patient(2, "Jane", "Smith", "1985-08-22", "Female", 
            "555-0102", "jane.smith@email.com"));
        patients.add(new Patient(3, "Bob", "Johnson", "1995-03-10", "Male", 
            "555-0103", "bob.johnson@email.com"));
    }
    
    public String getPatients() {
        StringBuilder json = new StringBuilder();
        json.append("{\"patients\":[");
        
        for (int i = 0; i < patients.size(); i++) {
            json.append(patients.get(i).toJson());
            if (i < patients.size() - 1) {
                json.append(",");
            }
        }
        
        json.append("]}");
        return json.toString();
    }
}