import { useState } from "react";
import axios from "axios";

function StudentDashboard() {
  const [facultyName, setFacultyName] = useState("");
  const [rating, setRating] = useState(0);
  const [message, setMessage] = useState("");

  const submitFeedback = async () => {
    if (!facultyName || !rating || !message) {
      alert("All fields required");
      return;
    }

    await axios.post(
      "http://localhost:5000/api/feedback",
      { facultyName, rating, message },
      {
        headers: {
          Authorization: localStorage.getItem("token"),
        },
      }
    );

    alert("Feedback submitted");
    setFacultyName("");
    setRating(0);
    setMessage("");
  };

  return (
    <div className="container">
      <h2>Student Dashboard</h2>

      <input
        placeholder="Enter Faculty Name"
        value={facultyName}
        onChange={(e) => setFacultyName(e.target.value)}
      />

      <div className="rating-container">
        <p>Rate Faculty:</p>
        {[1, 2, 3, 4, 5].map((num) => (
          <button
            key={num}
            className={rating === num ? "active-rating" : ""}
            onClick={() => setRating(num)}
          >
            {num}
          </button>
        ))}
      </div>

      <textarea
        placeholder="Enter Feedback"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <button onClick={submitFeedback}>Submit Feedback</button>
    </div>
  );
}

export default StudentDashboard;
