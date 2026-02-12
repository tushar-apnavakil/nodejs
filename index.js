const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
  console.log('server is running on port ', port)
})

app.get('/twitter', (req, res) => {
    res.send('tushardotcom!')
})

app.get('/login', (req,res) => {
    res.send(`<h1>pls login here</h1>`)
})

app.get('/youtube', (req, res) => {
    res.send('<h2>Chai Aur Code</h2>')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
