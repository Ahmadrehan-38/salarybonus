// Arrow Function
const calculateSalary = (salary) => {
    const bonus = salary * 0.10;
    const totalSalary = salary + bonus;

    return {
        bonus,
        totalSalary
    };
};

// User Input
let employeeName = prompt("Enter Employee Name:");
let salary = Number(prompt("Enter Basic Salary:"));

// Calculate Salary
const result = calculateSalary(salary);

// Display Result
console.log("===== Employee Salary Slip =====");
console.log("Employee Name :", employeeName);
console.log("Basic Salary  :", salary);
console.log("Bonus (10%)   :", result.bonus);
console.log("Total Salary  :", result.totalSalary);