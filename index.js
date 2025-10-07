const express = require('express')
const app = express()
const port = 3005
const db = require('../server/models')

app.use(express.json())

const passengerRouter = require("./routes/passenger")
const bookingRouter = require("./routes/booking")
const flightRouter = require("./routes/flight")

app.use("/api/Passenger", passengerRouter )
app.use("/api/Booking", bookingRouter)
app.use("/api/flight", flightRouter)

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`)
})