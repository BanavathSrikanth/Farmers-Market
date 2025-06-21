import React from 'react';
import { Link } from 'react-router-dom'; // Import Link for navigation
import '../styles.css'; // Ensure this path is correct

import  { useState } from 'react';
import {  useNavigate } from 'react-router-dom';

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch('http://localhost:5000/signups/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });

            const data = await response.json();
            if (response.ok) {
                // Login successful, store token, redirect
                localStorage.setItem('token', data.token);
                navigate('/'); // Navigate to home page after login
            } else {
                setError(data.message); // Show error message
            }
        } catch (err) {
            setError('An error occurred. Please try again.');
            console.error('Login error:', err);
        }
    };

    return (
        <div className="head">
            <main className="form-signin w-100 m-auto">
                <form onSubmit={handleLogin}>
                    <img className="mb-4" src="./images/FARMER’S.png" alt="Logo" width="72" height="57" />
                    <h1 className="h3 mb-3 fw-normal">Please log in</h1>

                    {error && <p className="text-danger">{error}</p>}

                    <div className="form-floating">
                        <input
                            type="email"
                            className="form-control"
                            placeholder="name@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                        <label>Email address</label>
                    </div>
                    <div className="form-floating">
                        <input
                            type="password"
                            className="form-control"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                        <label>Password</label>
                    </div>

                    <button className="btn btn-primary w-100 py-2" type="submit">
                        Log in
                    </button>

                    <p className="mt-3">
                        Don't have an account? <Link to="/signup">Sign up</Link>
                    </p>
                    <p className="mt-5 mb-3 text-body-secondary">© 2023-2026</p>
                </form>
            </main>
        </div>
    );
};

export default LoginPage;
