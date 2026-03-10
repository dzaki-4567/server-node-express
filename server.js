const express = require('express')
const studentRoute = require('./routes/student.route')

const app = express()
const PORT = 3000

app.use(express.json())

app.get('/', (req, res) => {
    res.send({
        message: 'Server berjalan'
    })
})

app.use('/students', studentRoute)

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`)
})