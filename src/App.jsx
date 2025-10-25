import React from 'react'
import Navbar from './components/navbar/Navbar'
import Programs from './components/programs/programs'
import Title from './components/title/Title'
import About from './components/about/about'
import Campus from './components/campus/campus'
import Testemonial from './components/testemonial/Testemonial'
import Contact from './components/contact/Contact'
import Footer from './components/footer/Footer'
import UsestateCounter from './Hooks/UsestateCounter'
import UsestateCounter2 from './Hooks/UsestateCounter2'
import Hero from './components/hero/Hero'

const App = () => {
  return (
    <div>
      <Navbar/>
      <Hero/>

      <div className='container'>
         <Title subTitle="Our Program" title="What We Offer"/>
        <Programs/>
      </div>
      <About/>
       <Title subTitle="Gallery" title="Campus photos"/>
   <Campus/>
    <Title subTitle="Testimonials" title="What Student Says"/>
    <Testemonial/>
     <Title subTitle="contact us" title="Get in Touch "/>
     <Contact/>
     {/* <UsestateCounter/> */}
     <UsestateCounter2/>
     <Footer/>
    </div>
  )
}

export default App
