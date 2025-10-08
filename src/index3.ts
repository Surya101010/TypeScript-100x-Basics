interface User {
	firstName: string;
	lastName: string;
	email: string;
	age: number;
}
let a : User ={
    firstName: "hello",
	lastName: "string",
	email: "string",
	age: 23
}
console.log(a.age);
type User1 = {
	firstName: string;
	lastName: string;
	age: number
}
let b: User1 ={
    firstName: "string",
	lastName: "string",
	age: 12 
}
console.log(b.firstName)
type Employee = {
  name: string;
  startDate: Date;
};

type Manager = {
  name: string;
  department: string;
};

type TeamLead = Employee & Manager;

const teamLead: TeamLead = {
  name: "harkirat",
  startDate: new Date(),
  department: "Software developer"
};

console.log(teamLead.startDate)