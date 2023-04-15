/** @format */

let arr = [
  { id: 1, name: "john", age: "18", profession: "developer" },
  { id: 2, name: "jack", age: "20", profession: "developer" },
  { id: 3, name: "karen", age: "19", profession: "admin" },
];

function PrintDeveloperbyMap() {
  //Write your code here , just console.log
  arr.map(emp=>{
    if(emp.profession==="developer")console.log(emp);
  });
}

function PrintDeveloperbyForEach() {
  //Write your code here , just console.log
  arr.forEach(emp=>{
    if(emp.profession==="developer")console.log(emp);
  });
}

function addData() {
  //Write your code here, just console.log
  let newEmp={id:4,name:"susan",age:"20",profession:"intern"};
  arr.push(newEmp);
  console.log(arr);
}

function removeAdmin() {
  //Write your code here, just console.log
  arr=arr.filter(emp=>
    arr.profession!=="admin");
    console.log(arr);
}

function concatenateArray() {
  //Write your code here, just console.log
  let nEmp=[
    {id:5,name:"sara",age:"21",profession:"designer"},
    {id:6,name:"sneha",age:"26",profession:"intern"},
    {id:7,name:"neha",age:"29",profession:"manager"}
  ];
  let comb=arr.concat(nEmp);
  console.log(comb);
}
