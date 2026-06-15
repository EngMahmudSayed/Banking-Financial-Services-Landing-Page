
import './App.css'
import {
  Navbar,
  Hero,
  Business,
  Billing,
  CardDeal,
  Testimonials,
  CTA,
  Footer,
  Stats
} from './components';

function App() {

  return (
    <div className="w-full overflow-hidden bg-[#00060e]">
    <div className="px-0 sm:px-0 mx-auto">
      <Navbar />
    </div>
    
      <div>
        <Hero />
      </div>
      <div className='bg-primary'>
        <Stats />
      </div>
      <div className="bg-[#00060e]">

        <Business />
        <Billing />
        <CardDeal />
        <Testimonials />
        <CTA />
        <Footer />
      </div>

   </div>
  )
}

export default App
