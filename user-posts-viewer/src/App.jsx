import { useEffect , useState } from 'react'

function App() {
  
  const [users , setUsers] = useState([]);
  const [posts, setposts] = useState([]);
  const [userId, setUserId] = useState("");
  const [loading, setLoading] = useState(false);
  const [sort, setSort] = useState("asc");

  //fetch user

  useEffect(() => {
    const controller = new AbortController();

    fetch("https://jsonplaceholder.typicode.com/users", {
      signal:controller.signal,
    })
    .then((res) => res.json())
    .then(setUsers);
    return () => controller.abort();
  },[]);

  useEffect(() => {
    if(!userId) return;
    const controller = new AbortController();
    setLoading(true);


    fetch(`https://jsonplaceholder.typicode.com/posts?userId={userId}`, {
      signal:controller.signal,
    })
    .then((res) => res/json())
    .then(setposts)
    .finally(() => setLoading(false));

    return () => controller.abort();
  },[userId]);

  const sortedPosts = [...posts].sort((a,b) => sort === "asc" ?
a.title.localeCompare(b.title) :
b.title.localeCompare(a.title)
);




  return (
   <div className='container'>
    <h2>User-Posts</h2>
    <select value={userId} onChange={(e) => setUserId(e.target.value)}>
      <option value="">Select a user...</option>
      {users.map((u) => (
        <option key={u.id} value={u.id}>
          {u.name}
        </option>
      ))}
    </select>

    {!userId && <p>
      Please select a user</p>}
   </div>
  )
}

export default App
