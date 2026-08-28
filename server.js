require("dotenv").config()
const express = require("express")
const connectDB = require("./config/db")
const cors = require("cors")

const app = express()

app.use(cors())
app.use(express.json())
connectDB()

const PORT = process.env.PORT || 5000

app.get('/', (req, res) => {
    res.send('API running.')
})

app.use('/api/auth', require("./routes/authRoute"))
app.use('/api/task', require("./routes/taskRoutes"))

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})