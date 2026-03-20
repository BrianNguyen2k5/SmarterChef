import React from 'react';
import Navbar from '@/components/__Navbar';
import Footer from '@/components/__Footer';
import Account from '@/components/__UserInfo';
import AccountPost from '@/components/__AccountPost';
import InforRecipe from '@/components/__DetailRecipe';
import BoxChatMini from '@/components/__BoxChatMini';
import 'normalize.css';

export default function PROFILE() {
    return (
        <div>
            <Navbar type="full"/>
            <Account />
            <AccountPost />
            <InforRecipe />
            <Footer />
            <BoxChatMini />
        </div >
    )
}
