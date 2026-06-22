const express = require("express");
const path = require("node:path");
const { Router } = require("express");
const app = express();
const route = Router();

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date(),
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date(),
  },
];

app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.render("index", { title: "Mini Messageboard", messages: messages });
});

route.get("/new", (req, res) => {
  res.render("form", { messages: messages });
});

app.use("/", route);

route.post("/new", (req, res) => {
  const msgUser = req.body.msgUser;
  const msgText = req.body.msgText;
  messages.push({ text: msgText, user: msgUser, added: new Date() });
  res.redirect("/");
});

route.get("/messages/:id", (req, res) => {
  const message = messages[req.params.id];
  res.render("message", { message });
});

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
  console.log(`Server is live on ${PORT}`);
});
