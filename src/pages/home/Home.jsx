import { useEffect } from "react";
import styles from "./home.module.css";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (!user) {
      navigate("/auth/login");
    }
  }, []);
  return <div>Home</div>;
}

export default Home;
