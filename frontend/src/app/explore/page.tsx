import React from 'react';
import Navbar from '@/components/__Navbar';
import Explore from '@/components/Explore';
import Footer from '@/components/__Footer'
import OtherFood from '@/components/__OtherFood';
import BoxChatMini from '@/components/__BoxChatMini';
import 'normalize.css';

export default function EXPLORE() {
    return (
        <div>
            <Navbar type="full"/>
            <Explore />
            <OtherFood />
            <Footer />
            <BoxChatMini />
        </div>
    )
}
