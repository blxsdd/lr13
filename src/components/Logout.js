import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { logout, selectUser } from '../features/userSlice';
import './Logout.css';

const Logout = () => {
  const user = useSelector(selectUser);
  const dispatch = useDispatch();

  return (
    <div className="logout">
      <h1>Welcome <span className="user__name">{user.name}</span></h1>
      <button className="logout__button" type="button" onClick={() => dispatch(logout())}>
        Logout
      </button>
    </div>
  );
};

export default Logout;
