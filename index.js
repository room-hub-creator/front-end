const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;
const path = require("path");

app.use(express.static(path.join(__dirname, "unit1-firts-programs")));
app.use(express.urlencoded({ extended: true }));
app.get("/hello", (req, res) => {
  res.sendFile(path.join(__dirname, "colors.js"));
});
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});
app.get("/edit", (req, res) => {
  res.sendFile(path.join(__dirname, "edit.html"));
});

app.get("/register", (req, res) => {
  res.sendFile(path.join(__dirname, "register.html"));
});

app.get("/students", (req, res) => {
  res.sendFile(path.join(__dirname, "students.html"));
});

app.post("/register", (req, res) => {
  const { fullName, email, phone, level } = req.body;
  res.send(
    `<h1>Registration Successful</h1><p>Name: ${fullName}</p><p>Email: ${email}</p><p>Phone: ${phone}</p><p>Level: ${level}</p>`,
  );
});

app.use((req, res) => {
  res.status(404).send("<h1>404</h1><p>Sorry, this page does not exist.</p>");
});

app.listen(PORT, () => {
  console.log(`server is running on http://localhost:${PORT}`);
});
