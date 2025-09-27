//EmployeeController.java
package com.example.employee_management.controller;


import com.example.employee_management.model.Employee;
import com.example.employee_management.service.EmployeeService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/employees")
@CrossOrigin(origins = "*")
public class EmployeeController {

    private final EmployeeService service;

    public EmployeeController(EmployeeService service) {
        this.service = service;
    }

    @PostMapping
    public ResponseEntity<Employee> add(@RequestBody Employee emp) {
        Employee newEmployee = service.saveOrUpdateEmployee(emp);
        return new ResponseEntity<>(newEmployee, HttpStatus.CREATED);
    }

    @GetMapping
    public ResponseEntity<List<Employee>> getAll() {
        return ResponseEntity.ok(service.getAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Employee> getEmployeeById(@PathVariable Long id) {
        try {
            Employee employee = service.getById(id);
            return ResponseEntity.ok(employee);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.deleteEmployee(id);
        return ResponseEntity.noContent().build();
    }

    @PutMapping("/{id}")
    public ResponseEntity<Employee> update(@PathVariable Long id, @RequestBody Employee emp) {
        try {
            Employee updatedEmployee = service.updateEmployee(id, emp);
            return ResponseEntity.ok(updatedEmployee);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @GetMapping("/filter-sort")
    public ResponseEntity<List<Employee>> filterAndSort(
            @RequestParam(required = false) String role,
            @RequestParam(required = false) String department,
            @RequestParam(required = false) String name,
            @RequestParam(required = false, defaultValue = "asc") String sort) {
        if (role != null) {
            return ResponseEntity.ok(service.getByRole(role));
        }
        if (department != null) {
            return ResponseEntity.ok(service.getByDepartment(department));
        }
        if (name != null) {
            return ResponseEntity.ok(service.searchByName(name));
        }
        return ResponseEntity.ok(service.getEmployeesSortedByName(sort));
    }
}
