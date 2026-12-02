import Header from "../../layouts/Header";
import Footer from "../../layouts/Footer";
import RegisterForm from "../register";
import axios from "axios";
import { useState } from "react";

export default function RegisterPage() {
  const [Loading , seLoading] = useState(null)
  const [error , setError] = useState(false)

  const handleRegister = async(data) => {
    console.log(data);
    // try {
    //     const token = localStorage.getItem('token')
    //     const response = await axios.post('/register' , data , 
    //         {
    //         headers : {
    //             Authorization : `Bearer ${token}`,
    //             Accept : 'application/json',
    //             'Content-Type' : 'application/json'
    //         }});
    // } catch (error) {
    //     console.log(error);
        
    // }
  };

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />

      <main className="flex flex-1 items-center justify-center px-5 pt-24 pb-12">
        <RegisterForm
          onSubmit={handleRegister}
          onGoogle={() => console.log("Google register")}
          onGithub={() => console.log("Github register")}
        />
      </main>

      <Footer />
    </div>
  );
}