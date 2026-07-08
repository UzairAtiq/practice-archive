import url, { fileURLToPath } from 'url'

// URL module 

let urlNew = "https://www.google.com/search?q=Hello+world";

let urlObj = new URL(urlNew);
console.log(urlObj);

// URL format , converts a url object to url string agian 

console.log(url.format(urlObj))

//Getting the file url 
let fileURl = import.meta.url;
console.log(fileURl);
 // converting file url to proper ulr format 
 console.log(fileURLToPath(fileURl)); 
 // can also add params 
 console.log(urlObj.searchParams);
 urlObj.searchParams.append("limit",10)
console.log(urlObj);

