import { useEffect, useState } from "react";

function App() {
  const [ip, setIp] = useState("Loading...");

  useEffect(() => {
    const getIp = async () => {
      try {
        const url=import.meta.env.VITE_BASE_URL+"/api/get-ip"
        const res = await fetch(url);
        const data = await res.json();
        setIp(data.ip);
      } catch (err) {
        console.error("Error fetching IP:", err);
        setIp("Failed to fetch IP");
      }
    };

    getIp();
  }, []);

  return (
    <div style={{ fontFamily: "Arial", padding: "30px" }}>
      <h2>User IP Address</h2>
      <p style={{ fontSize: "20px" }}>{ip}</p>
    </div>
  );
}

export default App;