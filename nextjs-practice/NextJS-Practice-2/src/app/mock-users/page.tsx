import { revalidatePath } from "next/cache";
import { auth,currentUser } from "@clerk/nextjs/server";
type mockUser = {
  id: number;
  name: string;
};
const MockUsers = async () => {
  const authObj = await auth();
  const userObj = await currentUser();
  console.log({authObj,userObj});
  const res = await fetch("https://688593caf52d34140f6a117b.mockapi.io/users");
  const data: mockUser[] = await res.json();
  const formSubmisson = async(formData : FormData) => {
    "use server"
    const name = formData.get("name");
    const res = await fetch("https://688593caf52d34140f6a117b.mockapi.io/users",{
      method:"POST",
      headers:{
        "Content-type" : "application/json"
      },
      body: JSON.stringify({name}),
      
    });
    const newUser = await res.json();
    revalidatePath("/mock-users")
    console.log(newUser)
  }
  return (
    <div>
      <div>
        <form action={formSubmisson}>
          <input type="text" name="name" placeholder="Enter Your Name" required className="mb-4 border p-2 mr-2"/>
          <button>Submit</button>
        </form>
        {data.map((user) => (
        <div key={user.id} className="mt-6 text-black bg-white w-2xl m-auto border rounded-2xl">
          <li>ID : {user.id}</li>
          <li>Name : {user.name}</li>
        </div>
      ))}
      </div>
    </div>
  );
};

export default MockUsers;
