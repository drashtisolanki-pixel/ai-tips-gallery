import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddTip() {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newTip = {
      title,
      description,
    };

    await fetch("http://localhost:8000/tips", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newTip),
    });

    navigate("/");
  };

  return (
    <div style={styles.container}>
      <h1>Add New AI Tip</h1>

      <form style={styles.form} onSubmit={handleSubmit}>
        <input
          style={styles.input}
          type="text"
          placeholder="Tip Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <textarea
          style={styles.textarea}
          placeholder="Tip Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <button style={styles.btn} type="submit">
          Add Post
        </button>
      </form>
    </div>
  );
}

export default AddTip;

const styles = {
  container: {
    maxWidth: "600px",
    margin: "60px auto",
    padding: "30px",
    border: "1px solid #e5e7eb",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    marginTop: "20px",
  },
  input: {
    padding: "12px",
    fontSize: "16px",
    borderRadius: "6px",
    border: "1px solid #d1d5db",
  },
  textarea: {
    padding: "12px",
    fontSize: "16px",
    borderRadius: "6px",
    border: "1px solid #d1d5db",
    minHeight: "120px",
  },
  btn: {
    padding: "12px",
    backgroundColor: "#16a34a",
    color: "white",
    fontSize: "16px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
};
