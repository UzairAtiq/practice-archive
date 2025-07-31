import crypto, { createHash } from 'crypto';

//Creating a hash - encryptong but returns same string everytime
let hashed = createHash('sha256');
hashed.update('password1234');
console.log(hashed.digest('hex'));

//Creating random text 
crypto.randomBytes(16,(err,buf)=>{
  if(err) throw err;
  console.log(buf.toString('hex'));
})

//Creating a cipher IV that gives different encryption everytime 

const algorithm = 'aes-256-cbc';
const key = crypto.randomBytes(32);
const iv = crypto.randomBytes(16);

const cipher = crypto.createCipheriv(algorithm,key,iv);
let encrypted = cipher.update('Secret Message','utf-8','hex');
encrypted += cipher.final('hex');
console.log(encrypted);

const decipher = crypto.createDecipheriv(algorithm,key,iv);
let decrypted = decipher.update(encrypted,'hex','utf-8');
decrypted += decipher.final('utf-8');
console.log(decrypted);

