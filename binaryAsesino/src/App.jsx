import Logo from './Componenets/Logo.jsx'
import Member from './Componenets/Member.jsx'
import Chatbot from './Componenets/Chatbot.jsx'
import Setting  from './Componenets/Setting.jsx'
import SocialMedia from './Componenets/SocialMedia.jsx' 
import Review from './Componenets/Review.jsx'
import Product from './Componenets/Product.jsx'
import Footer from './Componenets/Footer.jsx'
import './Text/About.jsx' 


function App() {
  return(
    <>
    <Logo/>
    <Member/>
    <Setting/>
    <Product/>
    {/* <About/> */}
    <SocialMedia/>
    <Chatbot/>
    <Review/>
    <Footer/>
    
    </>
  )
}

export default App
