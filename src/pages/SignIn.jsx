import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SignIn() {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("https://fakestoreapi.com/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error("Login failed");
      }

      localStorage.setItem("token", data.token);
      alert("Login Success ");
      navigate("/home");

    } catch (err) {
      setError(err.message || "Invalid username or password ");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#eae4dc]">
      <div className="bg-[#f5f2ee] w-[400px] p-8 rounded-2xl shadow-md">
        
        <h2 className="text-2xl font-semibold mb-2">
          Welcome back
        </h2>
        <p className="text-gray-500 mb-6">
          Sign in to continue shopping.
        </p>

        {error && (
          <p className="text-red-500 mb-3">{error}</p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          
          <div>
            <label className="block mb-1 text-sm font-medium">
              Username
            </label>
            <input
              type="text"
              name="username"
              placeholder="Enter your username"
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-orange-400"
              required
            />
            
          </div>

          <div>
            <label className="block mb-1 text-sm font-medium">
              Password
            </label>
            <input
              type="password"
              name="password"
              placeholder="********"
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-orange-400"
              required
            />
            
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-orange-500 text-white py-2 rounded-lg hover:bg-orange-600 transition disabled:opacity-50"
          >
            {loading ? "Loading..." : "Sign in"}
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-5">
          Don't have an account?{" "}
          <span className="text-orange-500 cursor-pointer hover:underline">
            Sign up
          </span>
        </p>

      </div>
    </div>
  );
}