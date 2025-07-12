import React, { useEffect } from "react";
import { useCookies } from "react-cookie";
import { useState } from "react";
import { useDebounce } from "use-debounce";

const Login = () => {
  const [username, serUserName] = useState("");
  const [cookies, serCookies, removeCookies] = useCookies("username");
  const [debounceTerm] = useDebounce(username,500)
  const addCookieHandler = () => {
    serCookies("username", debounceTerm);
  };
  const removeCookieHandler = () => {
    removeCookies("username");
  }
  return (
    <div>
      <div>
        <div>Email:</div>
        <div>
          <input
            type="text"
            placeholder="Enter Your Email"
            value={username}
            onChange={(e) => serUserName(e.target.value)}
          />
        </div>
      </div>
      <div>
        <div>Password:</div>
        <div>
          <input type="text" placeholder="Enter Your Password" />
        </div>
      </div>
      <button onClick={addCookieHandler}>Set Cookies</button>
    <button onClick={removeCookieHandler}>Remove Cookies</button>
    </div>
  );
};

export default Login;
