//In anonymous funtion we have to store the funtion in a variable  ...
// and then we have to call the function with the help of that variable

let add=function(a,b){
    return a+b
}
console.log(add(3,4));

//Arrow function is used to declare the funtion without body
//example:
let details=(peyar,location) =>console.log(`Hi Iam  ${peyar}  from ${location}`)


//Call back function

let call=(func,peyar,location) =>{
     func(peyar,location)
}
return console.log(call(details,"elango","chennai"))


//Higher order funtion

function func(value1 , value2){ 
    return (value1,value2) => value1==value2
}let variable=func();
console.log(variable(2,2));


let d=() => console.log("hello from d function")
let s=() => {
    return d;
}
let x=s();
x()
