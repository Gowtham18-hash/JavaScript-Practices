// optional chaining  is used to access the nested elements of a Object

const job = {
    person : {
        name : "kavi",
        age:22
    },
    role : "developer",
    salary : "5 LPA",
    experience : 5 
}

console.log(job.person?.name);