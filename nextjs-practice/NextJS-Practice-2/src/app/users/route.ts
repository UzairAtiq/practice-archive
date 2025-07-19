export const users = [
  { 
    id: 1 ,
    name : " uzair"
  },
  {
    id : 2,
    name : " asad "
  }
]
 // Here json() and bleow json.stringiy do the same work , here it is done by next js behind the hood
export const GET = async () => {
return Response.json(users);
}

export const POST = async (request : Request) => {
const user = await request.json();
const newUser = {
  id : users.length + 1, // length of array is not used with () remember
  name : user.name
}
users.push(newUser);
  return new Response(JSON.stringify(newUser)
  , {
    headers : {
      "Content-Type" : "application/json"
    },
    status : 201
  })
}