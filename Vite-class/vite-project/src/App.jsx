import Counter from './components/Counter'
import UserDetails from './components/UserDetails'
import { useState } from 'react'
import Footer from './components/Footer'
import { GlobalProvider } from './contexts/GlobalContext'
import LoginForm from './components/Loginform'
import ProductList from './components/ProductList'
const App = () => {
  // let firstName ="Jai"
  // let lastName="Surya"
  // let age= 20;
  return (
    <>
    {/* <h1 className="text-4xl font-bold underline pb-2 mb-3 ml-110">Student Details</h1>
    <StudentCard fname={firstName} lname={lastName} age={age} />               {/*Preferred way*/}
    {/* {StudentCard({fname:firstName,lname:lastName,age:20})}  */}
    <Counter /> 
    <GlobalProvider>
     <UserDetails  />
     <Footer />
    </GlobalProvider>
    <LoginForm />
    <ProductList />
  </>
  )
}
export default App