import React, { useState } from 'react';
import axios from 'axios';

export default function Register() {
    const [form, setForm] = useState({ name: '', email: '', password: '' });
    const [message, setMessage] = useState('');

    const handleChange = e => setForm({...form, [e.target.name]: e.target.value });

    const handleSubmit = async e => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:8001/api/register', form);
            setMessage('Registration successful!');
        } catch (err) {
            setMessage('Registration failed: ' + ((err.response && err.response.data && err.response.data.message) ? err.response.data.message : 'Error'));
        }
    };

    return ( <
        div >
        <
        h2 > Register < /h2> <
        form onSubmit = { handleSubmit } >
        <
        input name = "name"
        placeholder = "Name"
        value = { form.name }
        onChange = { handleChange }
        required / > < br / >
        <
        input name = "email"
        placeholder = "Email"
        value = { form.email }
        onChange = { handleChange }
        required / > < br / >
        <
        input name = "password"
        type = "password"
        placeholder = "Password"
        value = { form.password }
        onChange = { handleChange }
        required / > < br / >
        <
        button type = "submit" > Register < /button> < /
        form > <
        div > { message } < /div> < /
        div >
    );
}