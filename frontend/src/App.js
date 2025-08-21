import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Register from './Register';
import Login from './Login';
import Profile from './Profile';
import Notify from './Notify';

function App() {
    return ( <
        Router >
        <
        nav style = {
            { padding: 10 } } >
        <
        Link to = "/register"
        style = {
            { marginRight: 10 } } > Register < /Link> <
        Link to = "/login"
        style = {
            { marginRight: 10 } } > Login < /Link> <
        Link to = "/profile"
        style = {
            { marginRight: 10 } } > Profile < /Link> <
        Link to = "/notify" > Notify < /Link> <
        /nav> <
        Routes >
        <
        Route path = "/register"
        element = { < Register / > }
        /> <
        Route path = "/login"
        element = { < Login / > }
        /> <
        Route path = "/profile"
        element = { < Profile / > }
        /> <
        Route path = "/notify"
        element = { < Notify / > }
        /> <
        Route path = "*"
        element = { < Register / > }
        /> <
        /Routes> <
        /Router>
    );
}

export default App;