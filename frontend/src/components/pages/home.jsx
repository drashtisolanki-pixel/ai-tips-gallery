import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();
  const [tips, setTips] = useState([]);

  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

  useEffect(() => {
    fetch("http://localhost:8000/tips/public")
      .then((res) => res.json())
      .then((data) => setTips(data))
      .catch((err) => console.error("Error fetching tips:", err));
  }, []);

  return (
    <div>
      <nav style={styles.navbar}>
        <h2>AI Tips Gallery</h2>
        <div style={styles.navLinks}>
          <span onClick={() => navigate("/")}>Home</span>
          {!isLoggedIn && (
            <>
              <span onClick={() => navigate("/login")}>Login</span>
              <span onClick={() => navigate("/signup")}>Signup</span>
            </>
          )}
        </div>
      </nav>

      <div style={styles.container}>
        <h1 style={styles.heading}>All AI Tips</h1>

        {isLoggedIn && (
          <div style={styles.actionRow}>
            <button style={styles.addBtn} onClick={() => navigate("/add-tip")}>
              + Add Post
            </button>
          </div>
        )}

        <div style={styles.grid}>
          {tips.map((tip) => (
            <div key={tip.id} style={styles.card}>
              <h3>{tip.title}</h3>
              <p>{tip.description}</p>

              {/* {isLoggedIn && (
                <div style={styles.cardActions}>
                  <span onClick={() => navigate(`/edit-tip/${tip.id}`)}>
                    ✏️
                  </span>
                  <span onClick={() => handleDelete(tip.id)}>🗑️</span>
                </div>
              )} */}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "20px 40px",
    borderBottom: "1px solid #e5e7eb",
  },
  navLinks: {
    display: "flex",
    gap: "20px",
    cursor: "pointer",
    fontSize: "16px",
  },
  container: {
    padding: "40px",
    maxWidth: "1100px",
    margin: "0 auto",
  },
  heading: {
    fontSize: "32px",
    marginBottom: "30px",
    textAlign: "center",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)", // 👈 always 2 per row
    gap: "25px",
  },

  card: {
    padding: "25px",
    borderRadius: "10px",
    border: "1px solid #e5e7eb",
    backgroundColor: "#fff",
    boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
  },

  actionRow: {
    display: "flex",
    justifyContent: "flex-end",
    marginBottom: "25px",
  },

  addBtn: {
    padding: "12px 22px",
    backgroundColor: "#22c55e",
    color: "#ffffff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "600",
    boxShadow: "0 6px 14px rgba(34, 197, 94, 0.35)",
    transition: "all 0.3s ease",
  },
  cardActions: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "15px",
    marginTop: "10px",
    cursor: "pointer",
    fontSize: "18px",
  },
};
