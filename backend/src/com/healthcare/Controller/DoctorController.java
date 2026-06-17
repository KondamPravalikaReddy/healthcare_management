package com.healthcare.Controller;

import com.healthcare.Model.Doctor;

import java.util.ArrayList;
import java.util.List;

public class DoctorController {
    
    private List<Doctor> doctors;
    
    public DoctorController() {
        doctors = new ArrayList<>();
        // Add sample doctors
        doctors.add(new Doctor(1, "Rajesh", "Kumar", "Cardiology", "9876543210", 
            "rajesh.kumar@hospital.com", "Mon-Fri: 9AM-5PM", 15, 4.8));
        doctors.add(new Doctor(2, "Priya", "Sharma", "Pediatrics", "9876543211", 
            "priya.sharma@hospital.com", "Mon-Sat: 10AM-6PM", 10, 4.7));
        doctors.add(new Doctor(3, "Amit", "Patel", "Orthopedics", "9876543212", 
            "amit.patel@hospital.com", "Tue-Sun: 8AM-4PM", 12, 4.6));
        doctors.add(new Doctor(4, "Sneha", "Reddy", "Dermatology", "9876543213", 
            "sneha.reddy@hospital.com", "Mon-Fri: 11AM-7PM", 8, 4.9));
        doctors.add(new Doctor(5, "Vikram", "Singh", "Neurology", "9876543214", 
            "vikram.singh@hospital.com", "Wed-Mon: 9AM-5PM", 20, 4.8));
    }
    
    public String getDoctors() {
        StringBuilder json = new StringBuilder();
        json.append("{\"doctors\":[");
        
        for (int i = 0; i < doctors.size(); i++) {
            json.append(doctors.get(i).toJson());
            if (i < doctors.size() - 1) {
                json.append(",");
            }
        }
        
        json.append("]}");
        return json.toString();
    }
}