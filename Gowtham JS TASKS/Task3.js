const data='[{"name":"Alice"},{"name":"Bob"},{"name":"Alice"}]';

const jsonArray = JSON.parse(data)
console.log(jsonArray);


const set=new Set()

for(i of jsonArray){
    set.add(i)
}
console.log(set);

const map=new Map(jsonArray);
const values =new Map()
    for(i of jsonArray){
        values.set(map.set(i))
    
}
console.log(values);

try{
    const jarray=JSON.parse(data)
    console.log(jarray)
    const newSet =new Set();
    for(i in jarray){
    newSet.add(jarray.name)
    }
}
catch{

    throw new Error("Invalid json format")
}