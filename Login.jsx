import React, { useContext, useState } from 'react';
import RecipeContext from '../context/RecipeContext';

const Login = () => {
  const { setUser } = useContext(RecipeContext);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setUser({ name, email });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" placeholder="Name" onChange={(e) => setName(e.target.value)} />
      <input type="email" placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
      <button type="submit">Login</button>
    </form>
  );
};

export default Login;
