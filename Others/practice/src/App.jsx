import React, { useEffect } from "react";
import Counter from "./Components/Counter";
import { useState } from "react";

function Users () => {
  const [Users, setUsers] = useState(0);

  useEffect(() => {
    const fetchUsers = () =>{
      fetch("https://fake-json-api.mock.beeceptor.com/users")
      const data = await response.json();
      setUsers(data);
    };

    fetchUsers();
    }, []);

  return (
    <>
      {/* <Counter /> */}
    </>
  );
};

export default Users;
