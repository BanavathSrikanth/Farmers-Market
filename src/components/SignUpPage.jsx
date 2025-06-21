import React from 'react';
import { Link } from 'react-router-dom'; // Import Link for navigation
import '../styles.css'; // Ensure this path is correct


import  { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const SignUpPage = () => {
    // State to manage form inputs
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [userType, setUserType] = useState('');
    const navigate = useNavigate();

    // Form submission handler
    const handleSignUp = async (e) => {
        e.preventDefault(); // Prevents page reload on form submission

        try {
            // Send a POST request to the backend
            const response = await fetch('http://localhost:5000/signups/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password, userType }),
            });

            const data = await response.json();
            if (response.ok) {
                alert('Sign-up successful!');
                navigate('/login'); // Redirect to login page on success
            } else {
                alert(data.message); // Show error message if any
            }
        } catch (error) {
            console.error('Error:', error);
        }
    };

    return (
        <div className="head">
            <main className="form-signin w-100 m-auto">
                <form onSubmit={handleSignUp} action='/Home'> {/* Bind form to the handler */}
                    <img className="mb-4" src="./images/FARMER’S.png" alt="Logo" width="72" height="57" />
                    <h1 className="h3 mb-3 fw-normal">Please sign up</h1>

                    <div className="form-floating">
                        <input
                            type="email"
                            className="form-control"
                            placeholder="name@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)} // Bind state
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
                            onChange={(e) => setPassword(e.target.value)} // Bind state
                            required
                        />
                        <label>Password</label>
                    </div>
                    <div className="customer-selection">
                        <select
                            className="form-select"
                            value={userType}
                            onChange={(e) => setUserType(e.target.value)} // Bind state
                            required
                        >
                            <option value="" disabled>Select your type</option>
                            <option value="Farmers">Farmers</option>
                            <option value="Customers">Customers</option>
                        </select>
                    </div>

                    <button className="btn btn-primary w-100 py-2" type="submit">Sign up</button>
                    <p className="mt-3">
                        Already have an account? <Link to="/login">Log in</Link>
                    </p>
                    <p className="mt-5 mb-3 text-body-secondary">© 2023-2026</p>
                </form>
            </main>
        </div>
    );
}

export default SignUpPage;
