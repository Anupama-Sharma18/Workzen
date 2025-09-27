//Employee.java
package com.example.employee_management.model;


import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
public class Employee {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    private String email;
    private String role;
    private String department;
    private Double salary;
    private String dob;
    private String joiningDate;
    private String leavingDate;
    private String linkedin;
    private String github;
    private String qualification;
    private String address;
    private String phone;
}