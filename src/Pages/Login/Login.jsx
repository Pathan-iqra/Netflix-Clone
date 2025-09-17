import logo from "../../assets/logo.png";
import { useState } from "react";
import { login, signup } from "../../Firebase";
import { useNavigate } from "react-router-dom";

export const Login = () => {
  const [signState, setSignState] = useState("Sign In");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const user_auth = async (event) => {
    event.preventDefault();
    try {
      if (signState === "Sign In") {
        await login(email, password);
      } else {
        await signup(name, email, password);
      }
      // ✅ redirect after successful login/signup
      navigate("/home");
    } catch (err) {
      console.error("Authentication error:", err.message);
      alert("Failed to login. Please check your credentials.");
    }
  };

  return (
    <div
      className="h-screen bg-cover bg-center px-[8%] py-5"
      style={{
        backgroundImage:
          "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(/background_banner.jpg)",
      }}
    >
      <img src={logo} className="w-40" alt="logo" />
      <div className="w-full max-w-[450px] bg-black/75 rounded-md p-12 mx-auto">
        <h1 className="text-[32px] font-medium mb-7">{signState}</h1>
        <form onSubmit={user_auth}>
          {signState === "Sign Up" && (
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              type="text"
              placeholder="Your name"
              className="w-full h-[50px] bg-[#333] text-white my-3 rounded-md px-5 py-4 text-[16px] font-medium outline-none border-none placeholder:font-medium"
            />
          )}

          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            placeholder="Email"
            className="w-full h-[50px] bg-[#333] text-white my-3 rounded-md px-5 py-4 text-[16px] font-medium outline-none border-none placeholder:font-medium"
          />
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            placeholder="Password"
            className="w-full h-[50px] bg-[#333] text-white my-3 rounded-md px-5 py-4 text-[16px] font-medium outline-none border-none placeholder:font-medium"
          />
          <button
            type="submit"
            className="w-full py-4 bg-[#e50914] text-white rounded-md text-[16px] font-medium mt-5 cursor-pointer"
          >
            {signState}
          </button>
          <div className="flex items-center justify-between text-[#b3b3b3] text-[13px] mt-3">
            <div className="flex items-center gap-2">
              <input type="checkbox" className="w-[18px] h-[18px]" />
              <label>Remember Me</label>
            </div>
            <p>Need Help?</p>
          </div>
        </form>
        <div className="mt-10 text-[#737373]">
          {signState === "Sign In" ? (
            <p>
              New to Netflix?{" "}
              <span
                className="ml-2 text-white font-medium cursor-pointer"
                onClick={() => setSignState("Sign Up")}
              >
                Sign Up Now
              </span>
            </p>
          ) : (
            <p>
              Already have an account?
              <span
                className="ml-2 text-white font-medium cursor-pointer"
                onClick={() => setSignState("Sign In")}
              >
                Sign In Now
              </span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
