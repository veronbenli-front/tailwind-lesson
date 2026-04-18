import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './index.css'
import Wrapper from './components/wrapper'
import Header from './components/header'


function App() {
  const [count, setCount] = useState(0)

  return (
    <Wrapper>
      <Header />

    </Wrapper>
  )
}

export default App



// <>
//   <div className="bg-medium-gray p-4">
//     <h1 className="text-almost-white text-2xl">
//       Верните конскую залупу
//     </h1>
//   </div>
// </>
