const IS_ABSENT = 0;
const IS_PART_TIME = 1;
const IS_FULL_TIME = 2;

const PART_TIME_HOURS = 4;
const FULL_TIME_HOURS = 8;
const WAGE_PER_HOUR = 20;

let empCheck = Math.floor(Math.random() * 3);

let empHours = 0;

switch (empCheck) {

    case IS_ABSENT:
        empHours = 0;
        console.log("Employee is Absent");
        break;

    case IS_PART_TIME:
        empHours = PART_TIME_HOURS;
        console.log("Employee is Part Time");
        break;

    case IS_FULL_TIME:
        empHours = FULL_TIME_HOURS;
        console.log("Employee is Full Time");
        break;
}

let empWage = empHours * WAGE_PER_HOUR;

console.log("Employee Hours : " + empHours);
console.log("Daily Wage : $" + empWage);