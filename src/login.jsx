import { useState } from "react";
import API from "./api";
import Swal from "sweetalert2";

function Login() {
  const [data, setData] = useState({
    email: "",
    password: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      console.log("LOGIN DATA:", data);
 
      const res = await API.post("/auth/login", data);

      localStorage.setItem("token", res.data.token);

      Swal.fire({
        title: "Success",
        text: "Logged in",
        icon: "success"
      });

    } catch (err) {
      console.log(err.response?.data);

      Swal.fire({
        title: "Error",
        text: err.response?.data || "Login failed",
        icon: "error"
      });
    }
  };

  return (
    <form onSubmit={handleSubmit}>
        <input
          value={data.email}
          onChange={(e) =>
            setData({ ...data, email: e.target.value })
          }
        />

        <input
          type="password"
          value={data.password}
          onChange={(e) =>
            setData({ ...data, password: e.target.value })
          }
        />

      <button type="submit">Login</button>
    </form>
  );
}

export default Login;
