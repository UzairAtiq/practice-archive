
import { useEffect, useState } from "react"

type User = {
id : number,
name : string 
username : string,
email : string , 
phone : string
}


const UsersSerber = async() => {
   const response = await fetch(
          "https://jsonplaceholder.typicode.com/users123")
          const users = await response.json();
  return ( 
    <div>
      {users.map((user : User)=> (
      <li key={user.id}>
        Name : {user.name}
      </li>
    ))}
    </div>
   );
}
 
export default UsersSerber;