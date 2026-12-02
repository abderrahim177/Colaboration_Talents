import Header from "../../layouts/Header";
import Footer from "../../layouts/Footer";
import LoginForm from "../Login";

export default function LoginPage() {
  const handleLogin = (data) => {
    console.log(data);
    // Ghadi تربط هادي بالـ Laravel login API
  };

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />

      <main className="flex flex-1 items-center justify-center px-5 pt-24 pb-12">
        <LoginForm
          onSubmit={handleLogin}
          onGoogle={() => console.log("Google login")}
          onGithub={() => console.log("Github login")}
        />
      </main>

      <Footer />
    </div>
  );
}