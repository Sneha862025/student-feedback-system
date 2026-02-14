import { useEffect, useState } from "react";
import axios from "axios";

function AdminDashboard() {
  const [feedback, setFeedback] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/feedback", {
        headers: {
          Authorization: localStorage.getItem("token"),
        },
      })
      .then((res) => setFeedback(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="container">
      <h2>Admin Dashboard</h2>

      {feedback.length === 0 ? (
        <p>No feedback available</p>
      ) : (
        feedback.map((f) => (
          <div key={f._id} className="card">
            <h4>Faculty: {f.facultyName}</h4>
            <p>Rating: ⭐ {f.rating}/5</p>
            <p>{f.message}</p>
            <small>By: {f.student?.name}</small>
          </div>
        ))
      )}
    </div>
  );
}

export default AdminDashboard;
