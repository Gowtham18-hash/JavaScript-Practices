//Map is one of the collections where you can store the values in key value format..
//map can store the duplicate values using the key value

//Map functions:
    // set(key)   set method is used to add the values to the map
    // get(key)   get method is used to get the element in the map
    // has(key)    used to check the element present in the map
    // delete(key)  used to delete the element in the map
    // clear()  method is used to clear all the element in the map

let map = new Map()
map.set(1,'Gowtham')
map.set(2,'elango')
map.set(3,'Abdullah')
for(let [key,value] of map){
console.log(`key is ${key} and value is ${value}`);}
