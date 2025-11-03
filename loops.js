const array=['int','const','float','double','long']
let result="";
    for(index in array){
       console.log(index);
    
    }
    for(index of array){
      result=result+index+" ";
    }
    console.log(result);

    // while loop
let seat =50;
while(seat>0){
    console.log(`seat number: ${seat}`);
    seat--;
}


//do - while loop

let lottery=10;
do{
    console.log(`lettory number ${lottery}`);
    lottery --;
}while(lottery>5)

    //odd even
for (let i=1;i<=10;i++){
    if(i%2==0){
        console.log(`${i} is Even`);
    }else{
        console.log(`${i} is Odd`)
    }
}

//prime number
let number=5;
for(let i=2;i<=number/2;i++){
    if(number%i==0){
        console.log(`${number} is not a prime`);
        break;
    }else{
        console.log(`${number} is Prime`)
        break;
    }
}


//vowels and consonants finder

let string="vowels and consonants"
var consonantCount=0;
var vowelCount=0;
for(character of string){
    if(['a','e','i','o','u'].includes(character)){
        ++vowelCount;  
     }
}
console.log(` count of vowel is ${vowelCount}`); 


for(character of string){
    if(!['a','e','i','o','u'].includes(character)){
        ++consonantCount;  
     }
     
}
console.log(` count of consonants is ${consonantCount}`);
