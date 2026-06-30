"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmployeeManager = void 0;
class EmployeeManager {
    constructor() {
        this.employees = [];
    }
    // Add Employee
    addEmployee(employee) {
        const exists = this.employees.find((emp) => emp.id === employee.id);
        if (exists) {
            console.log(`Employee with ID ${employee.id} already exists.`);
            return;
        }
        this.employees.push(employee);
        console.log(`Employee ${employee.name} added successfully.`);
    }
    // Remove Employee
    removeEmployee(id) {
        const index = this.employees.findIndex((emp) => emp.id === id);
        if (index === -1) {
            console.log(`Employee with ID ${id} not found.`);
            return;
        }
        const removedEmployee = this.employees[index];
        this.employees.splice(index, 1);
        console.log(`Employee ${removedEmployee.name} removed successfully.`);
    }
    // Get Employee by ID
    getEmployeeById(id) {
        return this.employees.find((emp) => emp.id === id);
    }
    // Update Employee Salary
    updateSalary(id, salary) {
        const employee = this.getEmployeeById(id);
        if (!employee) {
            console.log(`Employee with ID ${id} not found.`);
            return;
        }
        employee.salary = salary;
        console.log(`${employee.name}'s salary updated to ${salary}.`);
    }
    // List Active Employees
    getActiveEmployees() {
        return this.employees.filter((emp) => emp.isActive);
    }
    // Calculate Average Salary
    getAverageSalary() {
        if (this.employees.length === 0) {
            return 0;
        }
        const totalSalary = this.employees.reduce((sum, emp) => sum + emp.salary, 0);
        return totalSalary / this.employees.length;
    }
    // Bonus: Filter Employees by Department
    getEmployeesByDepartment(department) {
        return this.employees.filter((employee) => employee.department.toLowerCase() === department.toLowerCase());
    }
    // Bonus: Sort Employees by Salary
    sortEmployeesBySalary(ascending = true) {
        return [...this.employees].sort((a, b) => ascending ? a.salary - b.salary : b.salary - a.salary);
    }
    // Bonus: Group Employees by Department
    groupEmployeesByDepartment() {
        const groups = {};
        this.employees.forEach((employee) => {
            if (!groups[employee.department]) {
                groups[employee.department] = [];
            }
            groups[employee.department].push(employee);
        });
        return groups;
    }
}
exports.EmployeeManager = EmployeeManager;
