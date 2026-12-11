import { searchEmployees, getEmployeesByDepartment, calculateTotalSalary, getHighestPaidEmployee, getEmployeesBySalaryRange  } from "./utils/employeeUtils";
import { employees } from "./data/employees";


const result = searchEmployees("jay");
console.log("Search Results:", result);

const employByDepa = getEmployeesByDepartment(1);
console.log(employByDepa)

const totalEmployeeSalary = calculateTotalSalary(employees);
console.log("Total salary of employee is : " + totalEmployeeSalary);


const highestSalary = getHighestPaidEmployee(employees);
console.log("Highest Salary:", highestSalary);

const salaryRange =  getEmployeesBySalaryRange(40000, 50000);
console.log(`Salary range is ${salaryRange}` );
console.log(getEmployeesBySalaryRange(40000, 50000));