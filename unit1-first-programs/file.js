const fs=require('fs');
fs.writeFileSync("hello.txt","hello Nicole wabinga welcome to the world of backend development");

const content=fs.readFileSync("hello.txt",'utf-8');
console.log(content);