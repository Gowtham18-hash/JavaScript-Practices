let student={
    "name" : "Gowtham",
    "batch": "java",
    "timing":"eight thirty"
}

let jsonFormat=JSON.stringify(student);  //object to json
let objectFormat=JSON.parse(objectFormat);  //json to object
console.log(`Json format : ${jsonFormat}`);
console.log(`object format : ${objectFormat}`);

fetch("https://fakestoreapi.com/products")   //fetcho is a api
    .then(response => response.json())
    .then(data => console.log(data))



const jsonString ={"name":"Gowtham","age":"21","native":"t.v.malai","language":"java"}

let objectString = JSON.parse(jsonString)

     console.log(objectString.name);
     
  

  const json = '{"name":"John","age":25,"city":"Chennai"}';

const personObject = JSON.parse(jsonString);
console.log(personObject.name); // John




