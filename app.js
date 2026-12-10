const express=require("express");
const app=express();
const PORT=process.env.PORT||3000;
 const path=require('path');
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,"public")));
// req.body



app.get("/",(req,res)=>{
    
    res.send("<h1>WELCOME</h1>");
});

app.get("/about",(req,res)=>{
    res.send("<h1>ABOUT</h1>");
});

app.get('/contact/:id',(req,res)=>{
    const id=req.params.id;
    res.send(`<h1>CONTACT ${id}</h1>`);
});

app.get("/search",(req,res)=>{
    const name=req.query.name;
    const age=req.query.age;
    const code=req.query.code;
    res.send(`<h1>SEARCH</h1><p>Name: ${name}</p><p>Age: ${age}</p><p>Code: ${code}</p>`);
});
app.get('/register',(req,res)=>{
res.sendFile(path.join(__dirname,'register.html'));
});

app.post('/register',(req,res)=>{
    const {fullName,email,phone,level}=req.body;
    
    res.send(`<h1>Registration Successful</h1><p>Name: ${fullName}</p><p>Email: ${email}</p><p>Phone: ${phone}</p><p>Level: ${level}</p>`);
});

app.get('/api/student', (req, res) => { 
  res.json({ id: 1, fullName: 'Alice Uwase', level: 2 }); 
});
app.use((req,res)=>{
    res.status(404).send("<h1>404</h1><p>Sorry, this page does not exist.</p><a href='/'>HOME</a>");
});
app.listen(PORT,()=>{
    console.log(`Server is running on port http://localhost:${PORT}`);
})