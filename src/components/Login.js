import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { login } from '../features/userSlice';
import './Login.css';

const Login = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !password) return;
    // Educational demo: never dispatch or store a password in Redux.
    dispatch(login({ name: name.trim(), email: email.trim(), loggedIn: true }));
    setPassword('');
  };

  return (
    <div className="login">
      <form className="login__form" onSubmit={handleSubmit}>
        <h1>Login here</h1>
        <input type="text" name="name" placeholder="Name" aria-label="Name"
          value={name} onChange={(e) => setName(e.target.value)} required pattern={".*\\S.*"} />
        <input type="email" name="email" placeholder="Email" aria-label="Email"
          value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input type="password" name="password" placeholder="Password" aria-label="Password"
          value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="off" />
        <button className="submit__btn" type="submit">Log in</button>
        <p className="demo-note">Demo only. Use fictional login details.</p>
      </form>
    </div>
  );
};

export default Login;
