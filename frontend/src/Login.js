import React, { useState } from 'react';
import axios from 'axios';

export default function Login() {
    const [form, setForm] = useState({ email: '', password: '' });
    const [message, setMessage] = useState('');

    const handleChange = e => setForm({...form, [e.target.name]: e.target.value });

    const handleSubmit = async e => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:8001/api/login', form);
            localStorage.setItem('token', res.data.access_token);
            setMessage('Login successful!');
        } catch (err) {
            setMessage('Login failed: ' + ((err.response && err.response.data && err.response.data.message) ? err.response.data.message : 'Error'));
        }
    };

    return (
        <div>
            <h2>Login</h2>
            <form onSubmit={handleSubmit}>
                <input name="email" placeholder="Email" value={form.email} onChange={handleChange} required /><br />
                <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required /><br />
                <button type="submit">Login</button>
            </form>
            <div>{message}</div>
        </div>
    );
}