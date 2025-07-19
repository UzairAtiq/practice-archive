"use client"
import { useEffect, useState } from "react"

type User = {
id : number,
name : string 
username : string,
email : string , 
phone : string
}

const UsersClient = () => {
  const [users,setUsers] = useState<User[]>([])
  const [loading,setLoading] = useState(true);
  const [error,serError] = useState("");

  useEffect(()=> {
    const fetchData = async() => {
      try{
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );
        if(!response.ok) throw new Error("Failed to fetch Users");
        const data = await response.json();
        setUsers(data);
      } catch(err){
        serError(`Error Message: ${err}`)
      }finally{
        setLoading(false);
      }
    }
    fetchData();
  },[])
  return ( <div>
    {users.map((user)=> (
      <li key={user.id}>
        Name : {user.name}
      </li>
    ))}
  </div> );
}
 
export default UsersClient;