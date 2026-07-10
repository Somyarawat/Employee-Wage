const IS_ABSENT = 0;
const IS_PRESENT = 1;

let empCheck = Math.floor(Math.random() * 2);

if (empCheck == IS_ABSENT)
    console.log("Employee is Absent");
else
    console.log("Employee is Present");