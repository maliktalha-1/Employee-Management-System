"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const EmployeeManager_1 = require("./classes/EmployeeManager");
const findById_1 = require("./utils/findById");
const manager = new EmployeeManager_1.EmployeeManager();
// Sample Employees
const employee1 = {
    id: 1,
    name: "Ali",
    department: "IT",
    salary: 70000,
    isActive: true,
};
const employee2 = {
    id: 2,
    name: "Ahmed",
    department: "HR",
    salary: 60000,
    isActive: false,
};
const employee3 = {
    id: 3,
    name: "Fatima",
    department: "Finance",
    salary: 80000,
    isActive: true,
};
const employee4 = {
    id: 4,
    name: "Ayesha",
    department: "Marketing",
    salary: 65000,
    isActive: true,
};
const employee5 = {
    id: 5,
    name: "Usman",
    department: "Sales",
    salary: 55000,
    isActive: false,
};
// Add Employees
manager.addEmployee(employee1);
manager.addEmployee(employee2);
manager.addEmployee(employee3);
manager.addEmployee(employee4);
manager.addEmployee(employee5);
// Try adding duplicate employee
manager.addEmployee(employee1);
console.log("\n-----------------------------");
// Get Employee by ID
console.log("Employee with ID 3:");
console.log(manager.getEmployeeById(3));
console.log("\n-----------------------------");
// Update Salary
manager.updateSalary(2, 75000);
console.log(manager.getEmployeeById(2));
console.log("\n-----------------------------");
// Active Employees
console.log("Active Employees:");
console.log(manager.getActiveEmployees());
console.log("\n-----------------------------");
// Average Salary
console.log("Average Salary:");
console.log(manager.getAverageSalary());
console.log("\n-----------------------------");
// Remove Employee
manager.removeEmployee(5);
console.log("Employee after removal:");
console.log(manager.getEmployeeById(5));
console.log("\n-----------------------------");
console.log("Generic findById:");
console.log((0, findById_1.findById)([employee1, employee2, employee3, employee4, employee5], 4));
console.log("\n-----------------------------");
console.log("Employees in IT Department:");
console.log(manager.getEmployeesByDepartment("IT"));
console.log("\n-----------------------------");
console.log("Employees Sorted by Salary (Ascending):");
console.log(manager.sortEmployeesBySalary());
console.log("\n-----------------------------");
console.log("Employees Sorted by Salary (Descending):");
console.log(manager.sortEmployeesBySalary(false));
console.log("\n-----------------------------");
console.log("Department-wise Grouping:");
console.log(manager.groupEmployeesByDepartment());
