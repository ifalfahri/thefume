import { useState } from "react";
import Navbar from "./components/Navbar";
import Cursor from "./components/Cursor";
import Preloader from "./components/Preloader";
import Hero from "./components/Hero";
import Editorial from "./components/Editorial";
import Collections from "./components/Collections";
import Collaboration from "./components/Collaboration";
import Footer from "./components/Footer";

function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      <Preloader onComplete={() => setIsLoading(false)} />

      {!isLoading && <Cursor />}

      {!isLoading && (
        <main className="w-full min-h-screen bg-background-light overflow-hidden animate-fade-in">
          <Navbar />
          <Hero />
          <div className="relative z-10 -mt-[100vh] bg-background-light">
            <Editorial />
            <Collections />
            <Collaboration />
            <Footer />
          </div>
        </main>
      )}
    </>
  );
}

export default App;
