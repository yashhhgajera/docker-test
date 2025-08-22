const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.json(
    {
        "message": "Hello World!",
        "name": "Yash",
        "version": "1.0.0",
        "description": "This is a sample Node.js application running in Docker."
    }
  )
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
