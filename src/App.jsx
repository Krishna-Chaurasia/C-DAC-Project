import { ContactForm } from "./Forms/Contact"
import { LoginForm } from "./Forms/Login"
import { RegistrationFormReact } from "./Forms/RegistrationForm"


function App() {

  return (
    <>
      <div> 
        <RegistrationFormReact />
      </div>
      
       <div>
          <LoginForm />
       </div>
    
       <div>
        <ContactForm />
       </div>
      
    </>
  )
}

export default App
