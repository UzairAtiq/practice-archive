// var url = "http://mylogger.io/log"

// function log(message){
//   // Send an HTTP request
//   console.log(message);
// }
// function hello(
// ){
//   console.log("hello this is the exported funciton")
// }
// // module.exports.log = log;
// // module.exports.url = url;
//   // or 
//   module.exports = {
// hello,

//   }

function getPosts() {
console.log("Posts");
}
export function tellName(){
  console.log("Name");
}
export default getPosts;
