import React from 'react'
import { useState } from 'react'
import Header from '../Components/Header'
import Banner from '../Components/Banner'
import Collections from '../Components/Collections'
import Footer from '../Components/Footer'

import {Gents,Ladies} from '../data';
import WomenCollections from '../Components/WomenCollections'

export default function MainPage(){
    const [gentsFashion, setGentsFahion] = useState(Gents);
    const [ladiesFashion, setLadiesFahion] = useState(Ladies);

    console.log(Gents)
    return(
        <>
        <Header />
        <Banner />
        <Collections gentsFashion={gentsFashion} />
        <WomenCollections ladiesFashion={ladiesFashion} />
        <Footer />
        </>
    )
}