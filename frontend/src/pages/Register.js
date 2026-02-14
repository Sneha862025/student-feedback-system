import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Register() {
  const [form, setForm] = useState({});
  const navigate = useNavigate();

  const handleRegister = async () => {
    await axios.post("http://localhost:5000/api/auth/register", form);
    navigate("/");
  };

  return (
    <div className="container">
      <h2>Register</h2>
      <input placeholder="Name" onChange={(e) => setForm({...form, name: e.target.value})}/>
      <input placeholder="Email" onChange={(e) => setForm({...form, email: e.target.value})}/>
      <input placeholder="Password" type="password" onChange={(e) => setForm({...form, password: e.target.value})}/>
      
      <select onChange={(e) => setForm({...form, role: e.target.value})}>
        <option value="student">Student</option>
        <option value="admin">Admin</option>
      </select>

      <button onClick={handleRegister}>Register</button>
    </div>
  );
}

export default Register;
