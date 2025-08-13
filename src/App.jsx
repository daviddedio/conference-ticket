import { Form } from '../components/Form'
import { Ticket } from '../components/Ticket'
import { useState } from 'react'
import './App.css'

export const App = () => {

  const [ticket, setTicket] = useState('')

  return (
    <div className="relative w-full h-[850px] overflow-y-auto bg-black">
      {/* <!-- Fondo --> */}
      <div className="absolute inset-0 z-0 w-full min-h-screen bg-no-repeat bg-cover bg-center sm:bg-[url('/assets/images/background-desktop.png')] bg-[url('/assets/images/background-mobile.png')]">
      </div>

      {/* <!-- Rejilla --> */}
      <div className="absolute inset-0 z-10 w-full h-full opacity-50 bg-[url('/assets/images/pattern-lines.svg')]">
      </div>

      {/* <!-- Firuletes --> 825*400 446*208 */}
      <div className="absolute bottom-0 left-0 z-20 w-[300px] sm:w-auto">
        <picture>
          <img src="/assets/images/pattern-squiggly-line-bottom-desktop.svg" alt="decoracion1" />
        </picture>
      </div>
      <div className="absolute top-0 right-0 z-20 w-[200px] sm:w-[400px]">
        <picture>
          <img src="/assets/images/pattern-squiggly-line-top.svg" alt="decoracion2" />
        </picture>
      </div>

      {/* <!-- Circulos --> */}
      <div className="absolute z-30 top-[-80px] left-20">
        <img src="/assets/images/pattern-circle.svg" alt="decoracion3" />
      </div>
      <div className="absolute z-30 top-80 right-100">
        <img src="/assets/images/pattern-circle.svg" alt="decoracion3" />
      </div>


      {/* <!-- Formulario --> */}
      {ticket
        ? <Ticket ticket={ticket}/>
        : <Form setTicket={setTicket}/>}
    </div>
  )
}

