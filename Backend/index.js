const connectTomongo = require('./db');
const express = require('express')
var cors = require('cors')

connectTomongo();
const app = express();
const port = 5000

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello Asad!')
})
app.use(express.json());  //middleware
app.use('/api/auth', require('./routes/auth'))
app.use('/api/notes', require('./routes/notes'))

app.listen(port, () => {
  console.log(`NoteBook app listening at http://localhost:${port}`)
})
