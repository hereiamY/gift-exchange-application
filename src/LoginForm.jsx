import { useState } from 'react';
import "./LoginForm.css";

function LoginForm({ onLogin }) {
  const [username, setUsername] = useState('');

  function onChange(e) {
    setUsername(e.target.value);
  }

  function onSubmit(e) {
    e.preventDefault(); 
    onLogin(username);
  }

  return (
      <div className="login-container">
        <form className="login-form" action="#/login" onSubmit={onSubmit}>
          <label className="login-label">Username:
            <input className="login-username" value={username} onChange={onChange}/>
          </label>
          <button className="login-button" type="submit">Login</button>
        </form>
      </div>
  );
}

export default LoginForm;
