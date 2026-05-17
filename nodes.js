import express from "express"
import cors from "cors"
const app = express()
console.log("Starting node server...")

app.use(cors())
app.use(express.json())

let _temperature = 0
let _humidity = 0

app.post("/node", (req, res) => {
    const { temperature, humidity } = req.body
    _temperature = temperature
    _humidity = humidity
    console.log(`Received temperature: ${temperature}, humidity: ${humidity}%`)
    res.status(200).send("Data received")
})

app.get("/node", (req, res) => {
    res.status(200).json({ temperature: _temperature, humidity: _humidity })
})

app.listen(3000, () => {
    console.log("Node server is running on port 3000")
})