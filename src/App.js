import React from 'react';
import { useSelector } from 'react-redux';
import Login from './components/Login';
import Logout from './components/Logout';
import { selectUser } from './features/userSlice';
import './App.css';

function App() {
  const user = useSelector(selectUser);
  return <main className="App">{user ? <Logout /> : <Login />}</main>;
}

export default App;
