import { useEffect, useState } from "react";
import API from "./api";

function Profile() {
  const [msg, setMsg] = useState("");

  useEffect(() => {
    API.get("/auth/protected")
      .then(res => setMsg(res.data))
      .catch(() => setMsg("Access denied"));
  }, []);

  return <h1>{msg}</h1>;
}

export default Profile;
