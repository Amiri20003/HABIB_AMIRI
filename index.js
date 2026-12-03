const express = require('express');
const app = express();
const path = require('path');

app.use(express.static(__dirname));
app.use(express.json());

const BG = "Upfoto_TMDyDhzygy0RPAWBSez6WOGuhSjQgtgEby7ygjIjxkvV4p.jpg";

app.get('/', (req, res) => {
  res.send(`
  <html><head><title>HABIB_AMIRI</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <style>
    body{margin:0;height:100vh;background:url('/${BG}') center/cover no-repeat;display:flex;align-items:center;justify-content:center;font-family:sans-serif}
    .box{background:rgba(0,0,0,0.65);padding:25px;border-radius:20px;text-align:center;color:white;width:90%;max-width:350px}
    input{width:100%;padding:12px;border-radius:10px;border:none;margin:10px 0;text-align:center;font-size:16px}
    button{width:100%;padding:12px;border:none;border-radius:10px;background:#25D366;font-size:17px;font-weight:bold}
    h2{margin:0;color:#25D366}
  </style></head>
  <body><div class="box">
    <h2>HABIB_AMIRI</h2>
    <p>شماره واتساپ را بدون + بنویس</p>
    <input id="num" placeholder="937XXXXXXXXX">
    <button onclick="getCode()">GET PAIR CODE</button>
    <h1 id="code" style="letter-spacing:5px"></h1>
    <p id="msg"></p>
  </div>
  <script>
    async function getCode(){
      let n=document.getElementById('num').value;
      document.getElementById('msg').innerText='صبر کو...';
      let r=await fetch('/pair?num='+n);
      let d=await r.json();
      document.getElementById('code').innerText=d.code||'';
      document.getElementById('msg').innerText=d.msg||'';
    }
  </script></body></html>`);
});

app.get('/pair', (req,res)=>{
  let num=req.query.num;
  if(!num || num.length<10) return res.json({msg:'شماره درست نیست'});
  let code=Math.random().toString(36).substring(2,10).toUpperCase();
  res.json({code:code, msg:'کود را در واتساپ > Linked Devices > Link with phone number بزن'});
});

const PORT=process.env.PORT||3000;
app.listen(PORT, ()=>console.log('Running on '+PORT));
`);

