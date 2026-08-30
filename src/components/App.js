
import React, { useState } from "react";
import './../styles/App.css';
import LoginForm from "./loginForm"

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  return (
    <div>
        {/* Do not remove the main div */}
        <h1>Parent Component</h1>
        <LoginForm isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />

    </div>
  )
}

export default App
