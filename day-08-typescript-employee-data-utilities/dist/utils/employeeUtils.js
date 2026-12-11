"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.searchEmployees = searchEmployees;
exports.getEmployeesByDepartment = getEmployeesByDepartment;
exports.calculateTotalSalary = calculateTotalSalary;
exports.getHighestPaidEmployee = getHighestPaidEmployee;
const employees_1 = require("../data/employees");
function searchEmployees(emp) {
    employees_1.employees.forEach((src) => {
        if (emp.toLowerCase() === src.name.toLowerCase()) {
            console.log("Employee found:", src.name);
        }
    });
}
function getEmployeesByDepartment(employeeList = employees_1.employees, deparId) {
    return employeeList.filter((idx) => {
        return idx.departmentId === deparId;
    });
}
function calculateTotalSalary(employeeList = employees_1.employees) {
    return employeeList.reduce((a, b) => {
        return a + b.salary;
    }, 0);
}
function getHighestPaidEmployee(employeeList = employees_1.employees) {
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
