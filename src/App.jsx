import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [view, setView] = useState("priority");
  const [all, setAll] = useState([]);
  const [priority, setPriority] = useState([]);
  const [token, setToken] = useState("");

  useEffect(() => {
    async function init() {
      try {
        const auth = await axios.post(
          "http://20.207.122.201/evaluation-service/auth",
          {
            email: "km1313@srmis.edu.in",
            name: "Kishore M",
            rollNo: "RA2311003020805",
            accessCode: "QkbpxH",
            clientID: "710fc84a-c612-4011-bb00-79f8c5fc5fed",
            clientSecret: "ryEqASahfJhnBySx"
          }
        );

        const t = auth.data.access_token;
        setToken(t);

        const res = await axios.get(
          "http://20.207.122.201/evaluation-service/notifications",
          {
            headers: {
              Authorization: `Bearer ${t}`
            }
          }
        );

        const data = res.data.notifications || [];

        setAll(data);

        const weight = {
          Placement: 3,
          Result: 2,
          Event: 1
        };

        const sorted = [...data].sort((a, b) => {
          const wt = (weight[b.Type] || 0) - (weight[a.Type] || 0);
          if (wt !== 0) return wt;
          return new Date(b.Timestamp) - new Date(a.Timestamp);
        });

        setPriority(sorted.slice(0, 10));
      } catch (err) {}
    }

    init();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Campus Notifications</h2>

      <div style={{ marginBottom: "10px" }}>
        <button onClick={() => setView("all")}>All</button>
        <button onClick={() => setView("priority")}>Priority</button>
      </div>

      {view === "all" &&
        all.map((n) => (
          <div key={n.ID} style={{ padding: "5px 0" }}>
            {n.Type} - {n.Message}
          </div>
        ))}

      {view === "priority" &&
        priority.map((n) => (
          <div key={n.ID} style={{ padding: "5px 0" }}>
            {n.Type} - {n.Message}
          </div>
        ))}
    </div>
  );
}

export default App;