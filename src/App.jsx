
import { Routes, Route } from 'react-router-dom'
import './App.css'
import RootLayout from './componets/layouts/RootLayout'
import Home from './componets/pages/Home'
import About from './componets/pages/About'
import Error from './componets/pages/Error'
import Heading from './componets/common/Heading'
import Shop from './componets/pages/Shop'
import Contact from './componets/pages/Contact'

function App() {
   

  return (
    <>
    <Routes>
      <Route path="/" element={<RootLayout />}>
        <Route index element={<Home />} />          
        <Route path="about" element={<About />} /> 
        <Route path="shop" element={<Shop />} /> 
        <Route path="contact" element={<Contact />} /> 
        <Route path="*" element={<Error />} /> 
      </Route>
     </Routes>
    </>
  )
}

export default App
