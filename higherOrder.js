let count=0;

let func=()=>++count;

[func(),func(),func()];
console.log(count);


const areaOfCircle=(pi,r)=>{
    return pi*r*r;
}
console.log(areaOfCircle(3.14,15))


function factorial(num){
    if(num==1)
        return 1
    return num*factorial(num-1)
}
console.log(factorial(5));

const array=[1,2,3,4,5]
const result=array.filter(num=>num%2==0) //2 4 
.map(num=>num*2) // 4 8
.reduce((acc,curr)=>acc+curr,0);  12 
console.log(result);


const add=(a,b) =>a+b;
console.log(add(5))


let s1="gfg"
let s2=new String("gfg")
console.log(s1==s2)
console.log(s1===s2)