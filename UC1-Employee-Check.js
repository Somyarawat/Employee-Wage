// UC5 - Calculate Wages till Total Working Hours = 160 or Max Working Days = 20

const IS_PART_TIME = 1;
const IS_FULL_TIME = 2;

const PART_TIME_HOURS = 4;
const FULL_TIME_HOURS = 8;

const EMP_RATE_PER_HOUR = 20;
const MAX_WORKING_HOURS = 160;
const MAX_WORKING_DAYS = 20;

// Function to get employee working hours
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

let totalEmpHours = 0;
let totalWorkingDays = 0;

// Continue until either 160 hours or 20 days is reached
while (totalEmpHours < MAX_WORKING_HOURS && totalWorkingDays < MAX_WORKING_DAYS) {

    totalWorkingDays++;

    let empCheck = Math.floor(Math.random() * 3);

    let empHours = getWorkingHours(empCheck);

    totalEmpHours += empHours;

    console.log(
        "Day " + totalWorkingDays +
        " | Working Hours : " + empHours +
        " | Daily Wage : $" + (empHours * EMP_RATE_PER_HOUR)
    );
}

// Calculate Total Wage
let totalEmpWage = totalEmpHours * EMP_RATE_PER_HOUR;

console.log("\n========== Monthly Wage ==========");
console.log("Total Working Days : " + totalWorkingDays);
console.log("Total Working Hours : " + totalEmpHours);
console.log("Total Monthly Wage : $" + totalEmpWage);