let employees = [];
let editingId = null;
let nameSortOrder = 'asc';
let employeeToDeleteId = null;

const baseUrl = "http://localhost:8080/api/employees";
const employeeModalInstance = new bootstrap.Modal(document.getElementById("employeeModal"));
const deleteModalInstance = new bootstrap.Modal(document.getElementById("deleteModal"));
const viewModalInstance = new bootstrap.Modal(document.getElementById("viewModal"));

window.onload = loadEmployees;


//joining and leaving logic
function parseDate(dateStr) {
    if (!dateStr) return null;
    const parts = dateStr.split('-');
    // Date() constructor uses MM-DD-YYYY, so we reorder the parts
    return new Date(parts[2], parts[1] - 1, parts[0]);
}

function isValidDate(dateStr) {
    if (!dateStr) return true; // Allow empty string
    const regex = /^\d{2}-\d{2}-\d{4}$/;
    if (!regex.test(dateStr)) return false;

    const parts = dateStr.split('-');
    const day = parseInt(parts[0], 10);
    const month = parseInt(parts[1], 10);
    const year = parseInt(parts[2], 10);

    if (year < 1900 || year > 2100 || month < 1 || month > 12) return false;

    const monthLength = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    // Handle leap year
    if (year % 400 === 0 || (year % 100 !== 0 && year % 4 === 0)) {
        monthLength[1] = 29;
    }

    return day > 0 && day <= monthLength[month - 1];
}

// --- CRUD Operations ---

// CREATE & UPDATE
document.getElementById("employee-form").onsubmit = async function (e) {
    e.preventDefault();

        // date validation
        const dob = document.getElementById("dob").value;
        const joiningDate = document.getElementById("joiningDate").value;
        const leavingDate = document.getElementById("leavingDate").value;
        //salary validation
        const salary = parseFloat(document.getElementById("salary").value);

            // salary can't be negative
            if (salary < 0) {
                alert("Salary cannot be a negative value.");
                return;
            }

            //validating dates
        if (!isValidDate(dob)) {
            alert("Please enter a valid Date of Birth (DD-MM-YYYY).");
            return;
        }

        if (!isValidDate(joiningDate)) {
            alert("Please enter a valid Joining Date (DD-MM-YYYY).");
            return;
        }
        if (leavingDate && !isValidDate(leavingDate)) { // Check only if not empty
             alert("Please enter a valid Leaving Date (DD-MM-YYYY).");
             return;
        }


    // 2. Parse valid date strings into Date objects for comparison
        const joiningDateObj = parseDate(joiningDate);
        const leavingDateObj = parseDate(leavingDate);

        // 3. Perform the logical comparison
        if (joiningDateObj && leavingDateObj && leavingDateObj < joiningDateObj) {
            alert("Leaving date cannot be before the joining date.");
            return; // Stop form submission
        }


    const employee = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        role: document.getElementById("role").value,
        department: document.getElementById("department").value,
        salary: parseFloat(document.getElementById("salary").value),
        dob: dob,
        joiningDate: joiningDate,
        leavingDate: leavingDate,
        linkedin: document.getElementById("linkedin").value,
        github: document.getElementById("github").value,
        qualification: document.getElementById("qualification").value,
        address: document.getElementById("address").value,
        phone: document.getElementById("phone").value
    };

    const method = editingId ? "PUT" : "POST";
    const url = editingId ? `${baseUrl}/${editingId}` : baseUrl;

    try {
        const res = await fetch(url, {
            method: method,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(employee)
        });

        if (!res.ok) {
            throw new Error(`Failed to ${method === 'POST' ? 'add' : 'update'} employee.`);
        }

        employeeModalInstance.hide();
        resetForm();
        loadEmployees();

    } catch (err) {
        console.error("Error:", err);
        alert("Something went wrong while saving employee!");
    }
};

// READ
function loadEmployees() {
    fetch(baseUrl)
        .then(res => res.json())
        .then(data => {
            employees = data;
            displayEmployees(employees);
        })
        .catch(err => console.error("Error loading employees:", err));
}

// DELETE
document.getElementById("confirmDeleteBtn").addEventListener("click", () => {
    if (employeeToDeleteId !== null) {
        fetch(`${baseUrl}/${employeeToDeleteId}`, {
            method: "DELETE"
        })
        .then(res => {
            if (res.ok) {
                loadEmployees();
                deleteModalInstance.hide();
            } else {
                alert("Failed to delete employee");
            }
        })
        .catch(err => console.error("Delete error:", err));
    }
});

// UI & Utility Functions

function displayEmployees(data) {
    const tbody = document.getElementById("employee-table-body");
    tbody.innerHTML = "";
    if (data.length === 0) {
        const row = document.createElement("tr");
        row.innerHTML = `<td colspan="6" class="text-center text-danger">🚫 No employee found</td>`;
        tbody.appendChild(row);
        return;
    }
    data.forEach(emp => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${emp.name}</td>
            <td>${emp.email}</td>
            <td>${emp.role}</td>
            <td>${emp.department}</td>
            <td>${emp.salary}</td>
            <td>
                <button class="btn btn-sm btn-outline-primary" onclick="editEmployee(${emp.id})">Edit</button>
                <button class="btn btn-sm btn-outline-danger" onclick="confirmDeleteEmployee(${emp.id})">Delete</button>
                <button class="btn btn-sm btn-outline-info" onclick="viewEmployee(${emp.id})">View</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function openAddEmployeeModal() {
    resetForm();
    document.getElementById("employeeModalLabel").textContent = "Add Employee";
    document.getElementById("submitBtn").style.display = "inline-block";
    document.getElementById("updateBtn").style.display = "none";
    employeeModalInstance.show();
}

function editEmployee(id) {
    editingId = id;
    const employee = employees.find(emp => emp.id === id);
    if (!employee) return;

    document.getElementById("name").value = employee.name;
    document.getElementById("email").value = employee.email;
    document.getElementById("role").value = employee.role;
    document.getElementById("department").value = employee.department;
    document.getElementById("salary").value = employee.salary;
    document.getElementById("dob").value = employee.dob;
    document.getElementById("joiningDate").value = employee.joiningDate;
    document.getElementById("leavingDate").value = employee.leavingDate;
    document.getElementById("linkedin").value = employee.linkedin;
    document.getElementById("github").value = employee.github;
    document.getElementById("qualification").value = employee.qualification;
    document.getElementById("address").value = employee.address;
    document.getElementById("phone").value = employee.phone;

    document.getElementById("employeeModalLabel").textContent = "Edit Employee";
    document.getElementById("submitBtn").style.display = "none";
    document.getElementById("updateBtn").style.display = "inline-block";
    employeeModalInstance.show();
}
// New event listener for the "Save Changes" button
document.getElementById("updateBtn").addEventListener("click", () => {
    // Trigger the form submission logic
    document.getElementById("employee-form").requestSubmit();
});

function viewEmployee(id) {
    const emp = employees.find(e => e.id === id);
    if (!emp) return;

    document.getElementById("viewName").textContent = emp.name;
    document.getElementById("viewEmail").textContent = emp.email;
    document.getElementById("viewRole").textContent = emp.role;
    document.getElementById("viewDepartment").textContent = emp.department;
    document.getElementById("viewSalary").textContent = emp.salary;
    document.getElementById("viewDob").textContent = emp.dob || '-';
    document.getElementById("viewJoiningDate").textContent = emp.joiningDate || '-';
    document.getElementById("viewLeavingDate").textContent = emp.leavingDate || '-';
    document.getElementById("viewQualification").textContent = emp.qualification || '-';
    document.getElementById("viewAddress").textContent = emp.address || '-';
    document.getElementById("viewPhone").textContent = emp.phone || '-';
    document.getElementById("viewLinkedin").textContent = emp.linkedin || '-';
    document.getElementById("viewLinkedin").href = emp.linkedin || '#';
    document.getElementById("viewGithub").textContent = emp.github || '-';
    document.getElementById("viewGithub").href = emp.github || '#';

    viewModalInstance.show();
}

function confirmDeleteEmployee(id) {
    employeeToDeleteId = id;
    deleteModalInstance.show();
}

function resetForm() {
    document.getElementById("employee-form").reset();
    editingId = null;
}

function searchEmployee() {
    const searchTerm = document.getElementById("searchName").value.toLowerCase();
    if (searchTerm === "") {
        displayEmployees(employees);
        return;
    }
    const filteredEmployees = employees.filter(emp =>
        emp.name.toLowerCase().includes(searchTerm)
    );
    displayEmployees(filteredEmployees);
}

function toggleNameSort() {
    nameSortOrder = nameSortOrder === 'asc' ? 'desc' : 'asc';
    const sortedEmployees = [...employees].sort((a, b) => {
        const nameA = a.name.toLowerCase();
        const nameB = b.name.toLowerCase();
        if (nameA < nameB) return nameSortOrder === 'asc' ? -1 : 1;
        if (nameA > nameB) return nameSortOrder === 'asc' ? 1 : -1;
        return 0;
    });
    displayEmployees(sortedEmployees);
    updateSortArrow(nameSortOrder);
}

function updateSortArrow(order) {
    const btn = document.getElementById("nameSortBtn");
    btn.textContent = order === 'asc' ? '↑' : '↓';
}
