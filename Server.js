const express = require('express');
const fs = require('fs');
const app = express();
app.use(express.json());

function getDB(){
  try{ return JSON.parse(fs.readFileSync('database.json','utf8')); }
  catch(e){ return {}; }
}

app.get('/', (req,res)=>{
  res.send('Bot is Live! Database: ' + JSON.stringify(getDB()));
});

app.get('/database', (req,res)=>{
  res.json(getDB());
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=> console.log('Running on '+PORT));
