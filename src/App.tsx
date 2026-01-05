import React from 'react'
import Navbar from './components/Navbar'
import Welcome from './components/Welcome'


type Props = {}

const App = (props: Props) => {
  return (
    <main>
      <Navbar/>
      <Welcome/>
    </main>
  )
}

export default App
