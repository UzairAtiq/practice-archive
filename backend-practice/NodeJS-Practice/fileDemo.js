// File read Module 
import { readFile ,writeFile,appendFile} from 'fs/promises';


// Callback Version 
// fs.readFile('./text.txt','utf-8',(err,data)=>{
// if(err) throw err;
// console.log(data);
// })

// Synchronus Version 

// const data = fs.readFileSync('./text.txt','utf-8');
// console.log(data);

// Promise Version 

// readFile('./text.txt','utf-8')
// .then((data)=>console.log(data))
// .catch((err)=>console.log(err));

// Async/await verison 

// const readFileThis = async() => {
// try{
// const data = await readFile('./text.txt','utf-8')
// console.log(data);
// }catch(error){
//   console.log(error)
// }
  
// }

// Writing to a file 
// const writeFileThis = async() => {
//   try {
//     await writeFile('./text.txt','Hello i am writing to this file')
//   } catch (error) {
//     console.log(error);
//   }
// }
// writeFileThis();

const appendToFile = async() => {
try {
  await appendFile('./text.txt',"\nHello this is being written to next line")
} catch (error) {
  console.log(error)
}
}
appendToFile();
// readFileThis();