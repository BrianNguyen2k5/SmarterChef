// src/app/register/page.jsx
import React from 'react';
import Register from '../../components/Register';
import Navbar from '@/components/__Navbar';

export default function RegisterPage() {
    return (
        <div>
            <Navbar type="register"/>
            <Register />;
        </div>
    )
}
