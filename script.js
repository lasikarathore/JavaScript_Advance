// // Task 1: Array Operations

// const employees = [
//  { id: 1, name: "Aman", salary: 25000, department: "IT" },
//  { id: 2, name: "Ishika", salary: 18000, department: "HR" },
//  { id: 3, name: "Lasika", salary: 35000, department: "IT" },
//  { id: 4, name: "Ritik", salary: 22000, department: "Sales" },
//  { id: 5, name: "Anseema", salary: 28000, department: "IT" }
// ];



// // 1. Print only employee names 

// const employeeName = employees.map(employeee => employeee.name);
// console.log(employeeName);


// // 2. Employees whose salary is greater than 25000 

// const employeess = employees.filter(employess => employess.salary > 25000)
// console.log(employeess)


// // 3. Calculate total salary 
// const total = employees.reduce((sum , employee) => sum+employee.salary, 0)
// console.log(total)

// // 4. Calculate average salary
// const average = total / employees.length
// console.log(average)


// // // 5. Count employees in each department 
// const deptcount = employees.reduce((count, employee) => {

//     if (count[employee.department]) {
//         count[employee.department]++;
//     } else {
//         count[employee.department] = 1;
//     }

//     return count;

// },{} );
// console.log(deptcount);

// // 6. Sort employees by salary ascending order
// employees.sort((a,b) => b.salary - a.salary)
// console.log(employees)



// task 2


// Task 2: Promise Practice

const Employees = [
    { id: 1, name: "Aman", salary: 25000, department: "IT" },
    { id: 2, name: "Ishika", salary: 18000, department: "HR" },
    { id: 3, name: "Lasika", salary: 35000, department: "IT" },
    { id: 4, name: "Ritik", salary: 22000, department: "Sales" },
    { id: 5, name: "Anseema", salary: 28000, department: "IT" }
];


function fetchEmployee(Employees) {

    return new Promise((resolve, reject) => {

        setTimeout(() => {

            if (Employees.length > 0) {

                resolve(Employees);

            } else {

                reject("Employee data not there");

            }

        }, 2000);

    });

}


fetchEmployee(Employees)
    .then((result) => {
        console.log(result);

    })
    .catch((error) => {

        console.log( error);

    });
 
   
   
   
   //   task 3 Async/Await -


   
//      async function getEmployeedata() {
   
//        try {
   
//            console.log("Loading!!! employee data...");
   
//            const resultt = await fetchEmployee(Employees);
   
//            console.log(resultt);
   
//        } catch (error) {
//            console.log("Error:", error);
//        }
   
//    }
//    getEmployeedata();
   












// // task 4 --> Destructuring & Spread Operator


//  const employee = {
//    id: 1,
//    name: "Ritik",
//    salary: 25000
// };


// // 1. Destructure all properties into separate variables.
// const {id, name , salary} = employee;
// console.log(name);

// // 2. Create a new object by adding: department and experience
// // 3. used spread operator while creating obj.

// const copy = { ...employee}
// copy.department = "it";
// copy.experience = 3;
// console.log(copy);


// // 4. Print both the original and the updated object.

// console.log(employee)
// console.log(copy)





