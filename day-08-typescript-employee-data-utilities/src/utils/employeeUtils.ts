import { employees } from "../data/employees";
import { Employee } from "../types/employee";

export function searchEmployees(searchText: string): Employee[] {
  const searchValue = searchText.trim().toLowerCase();

  if (!searchValue) {
    return [];
  }

  return employees.filter((employee) => {
    return employee.name.toLowerCase().includes(searchValue);
  });
}

export function getEmployeesByDepartment(
  departmentId: number,
  employeeList: Employee[] = employees
): Employee[] {
  return employeeList.filter((employee) => {
    return employee.departmentId === departmentId;
  });
}

export function calculateTotalSalary(employeeList: Employee[] = employees) {
  return employeeList.reduce((a, b) => {
    return a + b.salary;
  }, 0);
}

export function getHighestPaidEmployee(
  employeeList: Employee[] = employees,
): Employee | undefined {

  if (employeeList.length === 0) {
    return undefined;
  }

  return employeeList.reduce((a, b) => {
    if (b.salary > a.salary) {
      return b;
    }
    return a;
  });
}

export function getEmployeesBySalaryRange(
  minSalary: number,
  maxSalary: number,
  employeeList: Employee[] = employees
): Employee[] {

  // Validate salary range
  if (minSalary > maxSalary) {
    throw new Error("Minimum salary cannot be greater than maximum salary");
  }

  // Filter employees within salary range
  return employeeList.filter((employee) => {
    return (
      employee.salary >= minSalary &&
      employee.salary <= maxSalary
    );
  });
}