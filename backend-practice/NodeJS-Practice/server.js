import http from "http";
import fs from 'fs/promises';
import url from 'url';
import path from 'path'
// const PORT1 = process.env.PORT;
const PORT1 = 8000;
// Get current Path
const __filename = url.fileURLToPath(import.meta.url) // get the current file name 
const __dirname = path.dirname(__filename); // get the path of the file 
console.log(__filename,__dirname)
const server = http.createServer(async(req, res) => {
  //Check if method is GET
  try {
    if(req.method==='GET'){
       let filePath;
if (req.url === "/") {
    filePath = path.join(__dirname,'public','index.html')
  } else if (req.url === "/about") { 
       filePath = path.join(__dirname,'public','about.html')
  } else {
    res.writeHead(404, { 'Content-Type': 'text/html' });
    res.end(JSON.stringify("Not Found Page"));
  }
  const data = await fs.readFile(filePath);
  res.setHeader('Content-Type' , 'text/html');
  res.write(data);
  res.end();
    }else{
      throw new Error("Method Not allowed For Request");
    }
  } catch (error) {
     res.writeHead(500, { "Content-type": "text/html" });
    res.end("Server Error");
  }
  console.log(req.method, req.url);
  
});

server.listen(PORT1, () => {
  console.log("<h1>Server running on 8000 Port</h1>");
});
