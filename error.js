function ageFinder( age)
{ 
    try{
    if(age<18)
    {
        throw new Error ("Age cannot be minor")
    }

    else console.log(`${age} is valid age`);
    }
    catch(error){
        console.log("Age cannot be minor");
        
    }
}
ageFinder(12)