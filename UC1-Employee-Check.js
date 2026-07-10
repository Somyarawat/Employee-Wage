// UC4 - Calculate Wages for a Month assuming 20 Working Days

const IS_PART_TIME = 1;
const IS_FULL_TIME = 2;

const PART_TIME_HOURS = 4;
const FULL_TIME_HOURS = 8;

const EMP_RATE_PER_HOUR = 20;
const NUM_OF_WORKING_DAYS = 20;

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

// Calculate working hours for 20 days
for (let day = 1; day <= NUM_OF_WORKING_DAYS; day++) {

    let empCheck = Math.floor(Math.random() * 3);

    let empHours = getWorkingHours(empCheck);

    totalEmpHours += empHours;

    console.log(
        "Day " + day +
        " | Working Hours : " + empHours +
        " | Daily Wage : $" + (empHours * EMP_RATE_PER_HOUR)
    );
}

// Calculate Monthly Wage
let totalEmpWage = totalEmpHours * EMP_RATE_PER_HOUR;

console.log("\n========== Monthly Wage ==========");
console.log("Total Working Days : " + NUM_OF_WORKING_DAYS);
console.log("Total Working Hours : " + totalEmpHours);
console.log("Total Monthly Wage : $" + totalEmpWage);