import React from 'react';
import NavBar from '@/components/__Navbar';
import Community from '@/components/Community'
import BoxChatMini from '@/components/__BoxChatMini';
import OtherFood from '@/components/__OtherFood';
import Footer from '@/components/__Footer';

export default function COMMUNITY() {
    return (
        <div>
            <NavBar type="full"/>
            <Community />
            <OtherFood />
            <Footer />              
            <BoxChatMini />
        </div>
    )
}

