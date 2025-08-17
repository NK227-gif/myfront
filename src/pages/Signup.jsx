
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function SignUp({ setUser }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setUser({ name, email });
    navigate("/"); 
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-blue-200 via-indigo-300 to-purple-300">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg p-8 rounded-xl w-80"
      >
        <h2 className="text-2xl font-bold mb-6 text-center text-indigo-700">Sign Up</h2>
  
        <input
  type="text"
  placeholder="Full Name"
  value={name}
  onChange={(e) => setName(e.target.value)}
  required
  className="w-full mb-4 p-2 border rounded text-black"
/>

<input
  type="email"
  placeholder="Email Address"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  required
  className="w-full mb-4 p-2 border rounded text-black"
/>

<input
  type="password"
  placeholder="Password"
  required
  className="w-full mb-6 p-2 border rounded text-black"
/>

        <button
          type="submit"
          className="w-full bg-indigo-600 text-white p-2 rounded hover:bg-indigo-700"
        >
          Sign Up
        </button>
      </form>
    </div>
  );
}

export default SignUp;
