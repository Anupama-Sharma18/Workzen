//EmployeeService.java
package com.example.employee_management.service;

import com.example.employee_management.model.Employee;
import com.example.employee_management.repository.EmployeeRepository;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class EmployeeService {
    private final EmployeeRepository repo;

    public EmployeeService(EmployeeRepository repo) {
        this.repo = repo;
    }

    public Employee saveOrUpdateEmployee(Employee emp) {
        return repo.save(emp);
    }

    public List<Employee> getAll() {
        return repo.findAll();
    }

    public void deleteEmployee(Long id) {
        repo.deleteById(id);
    }

    public Employee updateEmployee(Long id, Employee updatedEmp) {
        Employee emp = repo.findById(id).orElseThrow(() -> new RuntimeException("Employee not found"));
        emp.setName(updatedEmp.getName());
        emp.setEmail(updatedEmp.getEmail());
        emp.setRole(updatedEmp.getRole());
        emp.setDepartment(updatedEmp.getDepartment());
        emp.setSalary(updatedEmp.getSalary());
        emp.setDob(updatedEmp.getDob());
        emp.setJoiningDate(updatedEmp.getJoiningDate());
        emp.setLeavingDate(updatedEmp.getLeavingDate());
        emp.setLinkedin(updatedEmp.getLinkedin());
        emp.setGithub(updatedEmp.getGithub());
        emp.setQualification(updatedEmp.getQualification());
        emp.setAddress(updatedEmp.getAddress());
        emp.setPhone(updatedEmp.getPhone());
        return repo.save(emp);
    }

    public List<Employee> getByRole(String role) {
        return repo.findByRole(role);
    }

    public List<Employee> getByDepartment(String dept) {
        return repo.findByDepartment(dept);
    }

    public List<Employee> searchByName(String name) {
        return repo.findByNameContainingIgnoreCase(name);
    }

    public List<Employee> getEmployeesSortedByName(String order) {
        if ("desc".equalsIgnoreCase(order)) {
            return repo.findAll(Sort.by(Sort.Direction.DESC, "name"));
        } else {
            return repo.findAll(Sort.by(Sort.Direction.ASC, "name"));
        }
    }

    public Employee getById(Long id) {
        return repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Employee not found with id: " + id));
    }
}
