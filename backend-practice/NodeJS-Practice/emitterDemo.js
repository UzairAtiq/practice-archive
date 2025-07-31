import {EventEmitter} from 'events';
const myEmitter = new EventEmitter();
function greetHandler(name,ok){
  console.log("Hello World!",name,ok);
}
function goodByeHandler(name,nametwo){
  console.log("goodbye world",name,nametwo);
}
myEmitter.on('greet',greetHandler);
myEmitter.on('goodbye',goodByeHandler);
myEmitter.emit('greet',"John","Doe");

function errorHandler(){
  console.log(error)
}
myEmitter.on('error',(err)=>{
console.log("Error is"," : ",err)
})
myEmitter.emit('error',new Error)