// import User from "./components/User";
// import Users from "./components/Users";

import { useEffect, useState } from "react";

function App() {
  // const name = "Karim";

  // const fetchUrl = "https://fake-json-api.mock.beeceptor.com/users";
  // const usersPromise = fetch(fetchUrl).then((res) => {
  //   return res.json();
  // });
  // const fetchUsers = fetch(
  //   "https://fake-json-api.mock.beeceptor.com/users"
  // ).then((res) => res.json());
  // console.log(fetchUsers);

  // useEffect=>
  const [users, setUsers] = useState([]);
  const [count, setCount] = useState(0);
  const handleCount = () => {
    setCount(count + 1);
  };

  console.log(users);

  useEffect(() => {
    fetch("https://fake-json-api.mock.beeceptor.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, [count]);

  return (
    <>
      <h1 className="text-5xl text-gray-500">Kaysa Laga : {count}</h1>
      <button
        onClick={handleCount}
        className="p-2 bg-amber-600 cursor-pointer m-4 rounded-xl"
      >
        Increase
      </button>
      {/* <Suspense fallback={<p>Loading.....</p>}>
        <Users usersPromise={usersPromise}></Users>
      </Suspense> */}
      {/* <User></User> */}
    </>
  );
}
export default App;
