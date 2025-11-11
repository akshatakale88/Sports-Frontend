// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { loginUser } from "../api/authAPI";
// import { saveToken } from "../utils/authHelper";
 
// export default function Login() {
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");
//   const navigate = useNavigate();
 
//   const handleSubmit = async (e) => {
//     e.preventDefault();
 
//     if (!username || !password) {
//       setError("Username and password are required");
//       return;
//     }
 
//     try {
//       const res = await loginUser({ username, password });
//       if (res?.token) {
//         saveToken(res.token);
//         alert("Login successful!");
//         navigate("/dashboard");
//       } else {
//         setError("Invalid response from server.");
//       }
//     } catch (err) {
//       setError(err);
//     }
//   };
 
//   return (
//     <div className="flex justify-center items-center h-screen bg-gray-900 text-white">
//       <div className="bg-gray-800 p-8 rounded-2xl shadow-lg w-96">
//         <h2 className="text-2xl font-bold mb-4 text-center">Login</h2>
//         <form onSubmit={handleSubmit}>
//           <input
//             type="text"
//             placeholder="Username"
//             className="w-full p-2 mb-3 rounded bg-gray-700 text-white"
//             value={username}
//             onChange={(e) => setUsername(e.target.value)}
//           />
//           <input
//             type="password"
//             placeholder="Password"
//             className="w-full p-2 mb-3 rounded bg-gray-700 text-white"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//           />
//           {error && <p className="text-red-400 text-sm mb-2">{error}</p>}
//           <button
//             type="submit"
//             className="w-full bg-blue-600 hover:bg-blue-700 py-2 rounded-lg font-semibold"
//           >
//             Login
//           </button>
//         </form>
//         <p className="text-center text-sm mt-4">
//           Don’t have an account?{" "}
//           <span
//             className="text-blue-400 cursor-pointer"
//             onClick={() => navigate("/register")}
//           >
//             Register
//           </span>
//         </p>
//       </div>
//     </div>
//   );
// }

// ======================================================================




// import React, { useState } from "react";
// import { loginUser } from "../api/authAPI";
 
// export default function Login() {
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");
 
//   const handleLogin = async (e) => {
//     e.preventDefault();
//     try {
//       const token = await loginUser(username, password);
//       localStorage.setItem("token", token);
//       window.location.href = "/dashboard";
//     } catch (err) {
//       setError("Invalid username or password");
//       console.error("Login failed:", err);
//     }
//   };
 
//   return (
//     <div style={{ textAlign: "center", marginTop: "100px" }}>
//       <h2>Login</h2>
//       <form onSubmit={handleLogin}>
//         <input
//           type="text"
//           placeholder="Username"
//           value={username}
//           onChange={(e) => setUsername(e.target.value)}
//         /><br /><br />
//         <input
//           type="password"
//           placeholder="Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//         /><br /><br />
//         <button type="submit">Login</button>
//       </form>
//       {error && <p style={{ color: "red" }}>{error}</p>}
//     </div>
//   );
// }



import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "../api/authAPI";
 
export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
 
  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
 
    if (!username || !password) {
      setError("Please enter username and password");
      return;
    }
 
    try {
      const response = await loginUser(username, password);
 
      // assuming backend returns { token: "..." }
      if (response.token) {
        localStorage.setItem("token", response.token);
        navigate("/dashboard");
      } else {
        setError("Invalid response from server");
      }
    } catch (err) {
      setError("Invalid username or password");
      console.error("Login failed:", err);
    }
  };
 
  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Login</h2>
      <form style={styles.form} onSubmit={handleLogin}>
        <input
          style={styles.input}
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          style={styles.input}
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button style={styles.button} type="submit">Login</button>
      </form>
      {error && <p style={styles.error}>{error}</p>}
      <p style={styles.text}>
        Don’t have an account?{" "}
        <Link to="/register" style={styles.link}>Register</Link>
      </p>
    </div>
  );
}
 
const styles = {
  container: {
    textAlign: "center",
    marginTop: "100px",
    background: "#111",
    color: "#fff",
    width: "300px",
    margin: "100px auto",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
  },
  title: { marginBottom: "20px", color: "#00aaff" },
  form: { display: "flex", flexDirection: "column" },
  input: {
    padding: "10px",
    margin: "8px 0",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  button: {
    background: "#00aaff",
    color: "white",
    padding: "10px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  text: { marginTop: "10px" },
  link: { color: "#00aaff", textDecoration: "none" },
  error: { color: "red", marginTop: "10px" },
};