require('dotenv').config()
const express = require('express')
const path = require('path')
const app = express();

app.use(express.static("dist"))

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "dist", "index.html"))
})

const PORT = process.env.PORT;
app.listen(PORT, () => {
    console.log(`Server started at PORT:${PORT}`)
})