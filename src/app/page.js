
async function getUsers(){
  try{
    const res= await fetch('https://jsonplaceholder.typicode.com/users');
  const users= await res.json()
  console.log(users);
  return users
  }catch(err){
    console.log(err);
    return [];

  }
}

export default async function Home() {

  let fetchedusersinfo=await getUsers();


  return (
    <div>
      <h1>Users Info</h1>

      {fetchedusersinfo.map((user)=>{
        return <div key={user.id}>
          <h2>{user.name}</h2>
          <p>{user.email}</p>
        </div>
      })}

    </div>
  );
}




