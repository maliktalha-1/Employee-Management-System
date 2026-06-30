import { Employee } from "../interfaces/Employee";

export class EmployeeManager {
  private employees: Employee[] = [];

  // Add Employee
  public addEmployee(employee: Employee): void {
    const exists = this.employees.find((emp) => emp.id === employee.id);

    if (exists) {
      console.log(`Employee with ID ${employee.id} already exists.`);
      return;
    }

    this.employees.push(employee);
    console.log(`Employee ${employee.name} added successfully.`);
  }

  // Remove Employee
  public removeEmployee(id: number): void {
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
  public getEmployeeById(id: number): Employee | undefined {
    return this.employees.find((emp) => emp.id === id);
  }

  // Update Employee Salary
  public updateSalary(id: number, salary: number): void {
    const employee = this.getEmployeeById(id);

    if (!employee) {
      console.log(`Employee with ID ${id} not found.`);
      return;
    }

    employee.salary = salary;
    console.log(`${employee.name}'s salary updated to ${salary}.`);
  }

  // List Active Employees
  public getActiveEmployees(): Employee[] {
    return this.employees.filter((emp) => emp.isActive);
  }

  // Calculate Average Salary
  public getAverageSalary(): number {
    if (this.employees.length === 0) {
      return 0;
    }

    const totalSalary = this.employees.reduce(
      (sum, emp) => sum + emp.salary,
      0
    );

    return totalSalary / this.employees.length;
  }

  // Bonus: Filter Employees by Department
  public getEmployeesByDepartment(department: string): Employee[] {
    return this.employees.filter(
      (employee) =>
        employee.department.toLowerCase() === department.toLowerCase()
    );
  }

  // Bonus: Sort Employees by Salary
  public sortEmployeesBySalary(ascending: boolean = true): Employee[] {
    return [...this.employees].sort((a, b) =>
      ascending ? a.salary - b.salary : b.salary - a.salary
    );
  }

  // Bonus: Group Employees by Department
  public groupEmployeesByDepartment(): Record<string, Employee[]> {
    const groups: Record<string, Employee[]> = {};

    this.employees.forEach((employee) => {
      if (!groups[employee.department]) {
        groups[employee.department] = [];
      }

      groups[employee.department].push(employee);
    });

    return groups;
  }
}