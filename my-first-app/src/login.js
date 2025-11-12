import React, { useState } from 'react';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    // Simple validation
    if (!username || !password) {
      setMessage('Both fields are required!');
      return;
    }

    // Simulated login (replace with real backend call)
    if (username === 'admin' && password === 'password') {
      setMessage('Login successful!');
    } else {
      setMessage('Invalid credentials');
    }
  };

  return (
    <div style={styles.container}>
      <form onSubmit={handleSubmit} style={styles.form}>
        <h3>Login</h3>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={styles.input}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
        />
        <button type="submit" style={styles.button}>Login</button>
        {message && <p style={styles.message}>{message}</p>}
      </form>
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    marginTop: '50px',
    backgroundColor: 'pink',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    width: '300px',
    padding: '20px',
    backgroundColor: '#af7cafff',
    border: '1px solid ',
    borderRadius: '5px',
    boxShadow: '0 2px 5px rgba(81, 14, 168, 0.1)',
  },
  input: {
    marginBottom: '10px',
    padding: '10px',
    fontSize: '16px',
    backgroundColor: "orange"
  },
  button: {
    padding: '10px',
    backgroundColor: '#135cbbff',
    color: '#d81d1dff',
    border: '40px',
    fontSize: '16px',
    cursor: 'pointer',
  },
  message: {
    marginTop: '10px',
    color: 'green',
    textAlign: 'center' ,
  },
};

export default Login;
