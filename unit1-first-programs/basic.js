const students=['Prince','nicole',"John","Mary","David"];
function greet(name){
    console.log(`Hello ${name}`);
}

for(const student of students){
   greet(student); 
}