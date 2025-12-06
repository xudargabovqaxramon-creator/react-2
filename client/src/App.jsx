import { useState, useEffect } from "react";

function App() {
  const [user, setUser] = useState([]);
  const [name, setname] = useState("");
  const [email, setemail] = useState("");
  const [age, setage] = useState(0);
  const [editId, setEditId] = useState(null);

  // get user
  const getuser = () => {
    fetch("http://localhost:3000/get_all_users")
      .then((res) => res.json())
      .then((info) => setUser(info))
      .catch((error) => console.log(error.message));
  };

  // delete
  const deleteuser = (id) => {
   
    fetch("http://localhost:3000/delete_users/" + id, {
      method: "DELETE",
       headers: {
        "Content-type": "application/json",
      }
    })
      .then((res) => res.json())
      .then((info) => {
        alert(info.message);
        getuser();
      })
      .catch((error) => console.log(error.message));
  };

  // add user
  const adduser = (event) => {
    event.preventDefault();
    fetch("http://localhost:3000/add_users", {
      method: "POST",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify({
        username:name,
        email: email,
        age: age,
      }),
    })
      .then((res) => res.json())
      .then((info) => {
        alert(info.message);
        getuser();
      })
      .catch((error) => console.log(error.message));
  };

  useEffect(() => {
    getuser();
  }, []);
  return (
    <div className="container">
      <h1 className="mt-5 mb-5">Register</h1>
      <form className="mt-5 py-5" onSubmit={adduser}>
        <input
          type="text"
          className="form-control mb-3"
          placeholder="Username..."
          value={name}
          onChange={(n) => setname(n.target.value)}
        />
        <input
          type="text"
          className="form-control mb-3"
          placeholder="email..."
          value={email}
          onChange={(n) => setemail(n.target.value)}
        />
        <input
          type="number"
          className="form-control mb-3"
          placeholder="Age..."
          value={age}
          onChange={(n) => setage(n.target.value)}
        />
        <button className="btn btn-primary" type="submit">
          Send
        </button>
      </form>
      <h1>Users page</h1>

      <table className="table mb-5 pb-5">
        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col">Name</th>
            <th scope="col">Email</th>
            <th scope="col">Age</th>
            <th scope="col">Update</th>
            <th scope="col">Delete</th>
          </tr>
        </thead>
        <tbody>
          {user.map((item, index) => (
            <tr scope="row" key={index}>
              <th>{index + 1}</th>
              <td>Name:{item.username}</td>
              <td>Email:{item.email}</td>
              <td>Age:{item.age}</td>
              <td>
                <button className="btn  btn-warning">edit</button>
              </td>
              <td>
                <button className="btn  btn-danger" onClick={()=> deleteuser(item.id)}>delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
