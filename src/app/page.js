import Blogcard from "@/components/Blogcard";
import Hero from "@/components/Hero";
import blogs from "@/data/blogs";


export default async function Home() {

  return(
    <div>
      <Hero />
<div className="" style={{ maxWidth: '1200px', margin: '0 auto',display :"grid", gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px' }}>
      { blogs.map((blog)=>{
        return  <Blogcard key={blog.id} blog={blog} />
      })}
      </div>


    </div>
  )
}

















// async function getUsers(){
//   try{
//     const res= await fetch('https://jsonplaceholder.typicode.com/users');
//   const users= await res.json()
//   console.log(users);
//   return users
//   }catch(err){
//     console.log(err);
//     return [];

//   }
// }

// export default async function Home() {

//   let fetchedusersinfo=await getUsers();


//   return (
//     <div>
//       <h1>Users Info</h1>

//       {fetchedusersinfo.map((user)=>{
//         return <div key={user.id}>
//           <h2>{user.name}</h2>
//           <p>{user.email}</p>
//         </div>
//       })}

//     </div>
//   );
// }




