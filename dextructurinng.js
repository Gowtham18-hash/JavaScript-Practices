//unpacking the values from the array: (storing the rest of values in a variable)
let cars=["audi",'kia','bmw'];
     let [car1,car2,car3]=cars;
     let [car4,...car6]=cars;

     console.log(car6);

//unpacking the values from the objects:

 let objName={
    name:'Gowtham',
    regNo:115,
    college:'gceb',
    hobbies:['pcGames','Socialmedia','gym']
}

//Spread operator  (spread method is used to store the values of array to another array using the variable name)
//it is used like a union operation 
let foods=['whiteRice','carrot','dates']
     let fruits=['apple','orange',...foods]
     console.log(fruits);
     