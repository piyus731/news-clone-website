import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Newsboard from './components/Newsboard';

export default function  App(){
    const [category,setcategory]=useState("general");
    return(
        <>

         <Navbar setcategory={setcategory}/>
        <Newsboard category={category}/>
        </>
    );
}

