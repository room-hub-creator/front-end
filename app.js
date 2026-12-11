const express=require("express");
const app=express();
const PORT=process.env.PORT||3000;
 const path=require('path');
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,"public")));
// req.body

app.use('/register',(req,res,next)=>{
    const date =new Date();
    console.log(`${date} -${req.method} - ${req.url}`);
    next();
});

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
app.get('/students/:id', (req, res, next) => { 
    const id = Number(req.params.id); 
    if (isNaN(id)) { 
        const err = new Error('Invalid student id'); 
        err.status = 400;      // Attach a 400 status to the error object 
        return next(err);      // Jump directly to the error handler below 
    } 
    res.send(`Student ${id}`); 
}); 
 
// A more complete error handler uses the status stored in the error: 
app.use((err, req, res, next) => { 
    const status = err.status || 500; // Use err.status if provided (400), otherwise 
500 
    console.error(err.message); 
    res.status(status).send(`<h1>${status}</h1><p>${err.message}</p>`); 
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