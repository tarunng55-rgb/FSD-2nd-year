const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();

// Middleware
app.use((req, res, next) => {
    console.log(req.method, req.url);
    next();
});

// Middleware to serve HTML files
function serveHTML(file) {
    return (req, res) => {
        fs.readFile(path.join(__dirname, file), "utf8", (err, data) => {
            if (err) {
                res.status(500).send("File not found");
            } else {
                res.send(data);
            }
        });
    };
}

// Routes
app.get("/", serveHTML("index.html"));
app.get("/about", serveHTML("about.html"));
app.get("/contact", serveHTML("contact.html"));

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
