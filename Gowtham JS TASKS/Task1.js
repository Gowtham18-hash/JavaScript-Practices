const numbers=[10,15,20,25,30];
function removeEven(array){
    
        let result = array.filter((array) => array%2!=0)
        return result;
    
}
console.log(removeEven(numbers));
