import React, { useState } from 'react';
import axios from 'axios';

export default function Profile() {
    const [form, setForm] = useState({ name: '', bio: '' });
    const [message, setMessage] = useState('');

    const handleChange = e => setForm({...form, [e.target.name]: e.target.value });

    const handleSubmit = async e => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('token');
            await axios.put('http://localhost:8002/api/profile', form, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setMessage('Profile updated!');
        } catch (err) {
            setMessage('Update failed: ' + ((err.response && err.response.data && err.response.data.message) ? err.response.data.message : 'Error'));
        }
    };

    return (
        <div>
            <h2>Update Profile</h2>
            <form onSubmit={handleSubmit}>
                <input name="name" placeholder="Name" value={form.name} onChange={handleChange} /><br />
                <input name="bio" placeholder="Bio" value={form.bio} onChange={handleChange} /><br />
                <button type="submit">Update</button>
            </form>
            <div>{message}</div>
        </div>
    );
}