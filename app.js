const express = require("express");
const path = require("path");
const site = require("./data/siteConfig");

const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

app.use((req, res, next) => {
  res.locals.site = site;
  res.locals.currentPath = req.path;
  next();
});

app.get("/", (req, res) =>
  res.render("pages/home", { title: "Home", page: "home" })
);

app.get("/about", (req, res) =>
  res.render("pages/about", { title: "About", page: "about" })
);

app.get("/services", (req, res) =>
  res.render("pages/services", { title: "Services", page: "services" })
);

app.get("/blog", (req, res) =>
  res.render("pages/blog", { title: "Blog", page: "blog" })
);

app.get("/contact", (req, res) =>
  res.render("pages/contact", { title: "Contact", page: "contact" })
);

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
