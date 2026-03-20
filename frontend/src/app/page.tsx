import React from 'react';
// import HeaderMainBeforeLogin from '@/components/HeaderMainBeforeLogin'; // Long comment lại cái này nha
import Navbar from '@/components/__Navbar';
import Main from '../components/Home'

export default function Home() {
  return (
    <div>
      <Navbar type="beforeLogin"/>
      <Main />
    </div>
  )
}

