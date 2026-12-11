import { useState } from 'react'
import './App.css'

function App() {
  return (
    <>
      <navbar />

      <main>
        <bio/>

        <Now/>
        <Skills/>
        <Hobbies/>

        <about/>
        <sociallinks/>
      </main>

      <Footer/>
    </>
  )
}
export default App
