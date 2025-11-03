function greeting(name , age , native){
    console.log(`My name is ${name} , my age is ${age}  and i am coming from ${native}`)
} 
// greeting("Gowtham" , 21, "velachery")

function product( number1 , number2){
    for(let i=0;i<=5;i++){
        if(i==3){
            return number1*number2
        }
        console.log(i);
    }
      console.log("program finished")
}
product(3,4)

