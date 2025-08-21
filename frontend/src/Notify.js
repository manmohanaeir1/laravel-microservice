import React, { useState } from 'react';
import axios from 'axios';

export default function Notify() {
    const [form, setForm] = useState({ user_id: '', message: '' });
    const [result, setResult] = useState('');

    const handleChange = e => setForm({...form, [e.target.name]: e.target.value });

    const handleSubmit = async e => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:8003/api/notify', form);
            setResult('Notification sent!');
        } catch (err) {
            setResult('Failed: ' + ((err.response && err.response.data && err.response.data.message) ? err.response.data.message : 'Error'));
        }
    };

    return (
        <div>
            <h2>Send Notification</h2>
            <form onSubmit={handleSubmit}>
                <input name="user_id" placeholder="User ID" value={form.user_id} onChange={handleChange} required /><br />
                <input name="message" placeholder="Message" value={form.message} onChange={handleChange} required /><br />
                <button type="submit">Send</button>
            </form>
            <div>{result}</div>
        </div>
    );
}