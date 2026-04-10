import { useState } from "react";
import API from "./api";
import Swal from "sweetalert2";

function Register() {
  const [data, setData] = useState({
    email: "",
    password: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/auth/register", data);

      Swal.fire({
        title: "Success",
        text: "User registered",
        icon: "success"
      });

    } catch (err) {
    console.log("ERROR:", err.response?.data);

    Swal.fire({
        title: "Error",
        text: err.response?.data || "Registration failed",
        icon: "error"
    });
    }


    console.log("REGISTER DATA:", data);

  };

  return (
    <form onSubmit={handleSubmit}>

        <input
        placeholder="Email"
        value={data.email}
        onChange={(e) =>
            setData({ ...data, email: e.target.value })
        }
        />

        <input
        type="password"
        placeholder="Password"
        value={data.password}
        onChange={(e) =>
            setData({ ...data, password: e.target.value })
        }
        />

      <button type="submit">Register</button>
    </form>
  );
}

export default Register;

