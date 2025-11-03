let unique=new Set([1,2,3,4,5,6,1,2,3,4,5,6])
unique.add(7)
unique.delete(1)
console.log(unique);
console.log(unique.has(9));


