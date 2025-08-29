import React from 'react'
import './App.css'
import {   Container } from './components/index'
import {   Footer, Hero, Header, MostPopular } from './sections/index'
function App() {
  return (
    <>
      <Header />
      <Container>
        <Hero />
        <MostPopular />
      </Container>
     
    </>
  )
}

export default App