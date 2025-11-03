
for(let i=0;i<=10;i++){
    if(i==5){
        break;
    }
    console.log(i)
}

for(let i=0;i<=10;i++){
    if(i==5){
        continue;
    }
    console.log(i)
}

function multiply(value){
    return result=value* value
}
console.log(multiply(5));
