import React,{ useState } from 'react'; 
function LoginForm ({ isLoggedIn, setIsLoggedIn }){

    const handleSubmit = (event) => {
        event.preventDefault();
        setIsLoggedIn(true);
    }
    if(isLoggedIn){
        return <h2>Welcome! You are logged in. </h2>
    }
    return (
      <div>
        {!isLoggedIn ? (
          <form onSubmit={handleSubmit}>
            <div>
              <label>Username:</label>
              <input type="text" />
            </div>

            <div>
              <label>Password:</label>
              <input type="password" />
            </div>

            <button type="submit">Login</button>
          </form>
        ) : (
          <h2>You are logged in! </h2>
        )}
      </div>
    );
}
export default LoginForm;