
try
{
// let result = x+5
// console.log(y); //ReferenceError: y is not defined

a=12;
console.log(a.length())

}
catch(Error){
    console.log("catch block..");
    
    console.log("Error recieved successfully:"+Error.message )
}

finally
{

    console.log("Finally block would always run whether there is error or not!!!");
    
}

 function error(a,b) {
try
{
   if(b==0){
    throw new Error("Division by zero is not possible!!")
   }
}
catch(error) {
    console.log("error name: "+error.message);
    
}
return a/b
}

error(5,0)