import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../api"; // adjust path if needed

function EditTip() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get(`/tips/${id}`)
      .then((res) => {
        setTitle(res.data.title);
        setDescription(res.data.description);
        setLoading(false);
      })
      .catch(() => {
        alert("Failed to load tip");
        navigate("/");
      });
  }, [id, navigate]);

  const handleUpdate = async () => {
    try {
      await API.put(`/tips/${id}`, {
        title,
        description,
      });
      alert("Post updated successfully");
      navigate("/");
    } catch (err) {
      alert(err, "Update failed");
    }
  };

  if (loading) return <p style={{ textAlign: "center" }}>Loading...</p>;

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Edit AI Tip</h2>

      <input
        style={styles.input}
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Title"
      />

      <textarea
        style={styles.textarea}
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Description"
      />

      <div style={styles.actions}>
        <button style={styles.saveBtn} onClick={handleUpdate}>
          💾 Save Changes
        </button>
        <button style={styles.cancelBtn} onClick={() => navigate("/")}>
          Cancel
        </button>
      </div>
    </div>
  );
}

export default EditTip;

const styles = {
  container: {
    maxWidth: "600px",
    margin: "60px auto",
    padding: "30px",
    borderRadius: "12px",
    border: "1px solid #e5e7eb",
    boxShadow: "0 10px 30px rgba(0,0,0,0.06)",
    backgroundColor: "#fff",
  },
  heading: {
    textAlign: "center",
    marginBottom: "25px",
  },
  input: {
    width: "100%",
    padding: "12px",
    fontSize: "16px",
    marginBottom: "15px",
    borderRadius: "8px",
    border: "1px solid #d1d5db",
  },
  textarea: {
    width: "100%",
    minHeight: "120px",
    padding: "12px",
    fontSize: "16px",
    borderRadius: "8px",
    border: "1px solid #d1d5db",
    marginBottom: "20px",
  },
  actions: {
    display: "flex",
    justifyContent: "space-between",
  },
  saveBtn: {
    padding: "10px 20px",
    backgroundColor: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "600",
  },
  cancelBtn: {
    padding: "10px 20px",
    backgroundColor: "#e5e7eb",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
};
