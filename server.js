require('dotenv').config()
const express = require('express')
const path = require('path')
const cors = require('cors')
const app = express();
const { fetchRows, editPrice } = require('./helper')

app.use(express.static("dist"))
app.use(express.json())

if (process.env.DEBUG) {
    app.use(cors())
}

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "dist", "index.html"))
})

app.patch("/api/tires/:rowId", async (req, res) => {
    const { rowId } = req.params;
    const { price } = req.body;
    const result = await editPrice(rowId, price)
    res.json({
        ...result
    })
})

app.get("/api/tires", async (req, res) => {
    const { page, search } = req.query;
    const data = await fetchRows(page, search);
    res.json({
        ...data
    })
})

const PORT = process.env.PORT;
app.listen(PORT, () => {
    console.log(`Server started at PORT:${PORT}`)
})