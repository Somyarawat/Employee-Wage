// UC3 - Refactor the code to write a function to get work hours

const IS_PART_TIME = 1;
const IS_FULL_TIME = 2;

const PART_TIME_HOURS = 4;
const FULL_TIME_HOURS = 8;
const WAGE_PER_HOUR = 20;

// Function to return working hours
function getWorkingHours(empCheck) {

    switch (empCheck) {

        case IS_PART_TIME:
            return PART_TIME_HOURS;

        case IS_FULL_TIME:
            return FULL_TIME_HOURS;

        default:
            return 0;
    }
}

// Generate Employee Check
let empCheck = Math.floor(Math.random() * 3);

// Get Employee Working Hours using Function
let empHours = getWorkingHours(empCheck);

// Calculate Daily Wage
let empWage = empHours * WAGE_PER_HOUR;

// Display Result
console.log("Employee Check : " + empCheck);

if (empHours == 0) {
    console.log("Employee is Absent");
} else if (empHours == PART_TIME_HOURS) {
    console.log("Employee is Part Time");
} else {
    console.log("Employee is Full Time");
}

console.log("Employee Hours : " + empHours);
console.log("Daily Wage : $" + empWage);