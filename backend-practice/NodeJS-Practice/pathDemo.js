import path, { dirname } from 'path';
import url from 'url';
// Conver url path of file into path form
let __filename = url.fileURLToPath(import.meta.url);
// Get the directory of the file 
const __dirname = dirname(__filename);

console.log(__filename,__dirname);

// Joining something to the directory 
let pathtwo = path.join(__dirname,'this','another');
console.log(pathtwo);

// getting only the basename 

console.log(path.basename(__filename));

// Getting the extenion name

console.log(path.extname(__filename));

// Getting all data 
 
console.log(path.parse(__filename));