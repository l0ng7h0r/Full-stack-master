const express = require('express');
const app = express();
const userRouter = require('./routes/userRoute');

app.use(express.json());

app.get("/hello", (req, res) => {
    res.send("Hello from app.js");
})

app.get("/", (req, res) => {
    res.json({
        message: "Hello from app.js",
        endpoint: {
            users: "/api/users",
            user: "/api/users/:id",
        }

    })
})

app.use("/api/users", userRouter);
app.use("/api/users/:id", userRouter);

module.exports = app;