const fs = require("fs");
const express = require("express");
const app = express();
app.use(express.json());
function writeFile(data) {
  return fs.writeFileSync("./data.js", data);
}
function readFile() {
  return fs.readFileSync("./data.json", "utf-8");
}

app.post("/add-user", (req, res) => {
  let data = readFile();
  let { name, age, email } = req.body;
  let existEmail = data.find((useremail) => useremail.email == email);
  if (existEmail) {
    res.json({ message: "email exists" });
    return;
  } else {
    const id = data.length + 1;
    data = writeFile({ id, name, age, email });
    res.json({ message: "user added", data });
  }
});

app.patch("/update-user/:id", (req, res) => {
  let data = readFile();
  let { id } = req.params;
  let userIndex = data.findIndex((user) => user.id == id);
  if (userIndex == -1) {
    res.json({ message: "user not found" });
  } else {
    let { name, age, email } = req.body;
    name ? data[userIndex].name == name : null;
    age ? data[userIndex].age == age : null;
    email ? data[userIndex].email == email : null;
    res.json({ message: "user updated", data });
  }
});

app.delete("/delete-user/:id", (req, res) => {
  let { id } = req.params;
  let userIndex = data.findIndex((user) => user.id == id);
  if (userIndex == -1) {
    res.json({ message: "user not found" });
  } else {
    fs.rmSync("./data.json", userIndex);
    res.json({ message: "user deleted", readFile });
  }
});

app.get("/get-user-by-name", (req, res) => {
  let { name } = req.body;
  let userName = data.findIndex((user) => user.name == name);
  if (userName == -1) {
    res.json({ message: "user not found" });
  } else {
    let found = readFile();
    res.json({ message: "found user", found: userName });
  }
});

app.get("/users", (req, res) => {
  const data = readFile();
  res.json({ message: "userdata", data });
});

app.get("/get-user-by-id/:id", (req, res) => {
  let { id } = req.params;
  let userData = data.find((user) => user.id == id);
  console.log(userData);
  if (userData) {
    res.json({ message: "user found" });
  } else {
    res.json({ message: "user not found" });
  }
});

app.listen(3000, () => {
  console.log("server is runnning on port 3000");
});
