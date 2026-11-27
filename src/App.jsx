import Navbar from "./components/Navbar/Navbar.jsx";
import Hero from "./components/Hero/Hero.jsx";
import Story from "./components/Story/Story.jsx";
import Design from "./components/Design/Design.jsx";
import Engineering from "./components/Engineering/Engineering.jsx";
import Features from "./components/Features/Features.jsx";
import Specifications from "./components/Specifications/Specifications.jsx";
import Footer from "./components/Footer/Footer.jsx";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Story />
        <Design />
        <Engineering />
        <Features />
        <Specifications />
      </main>

      <Footer />
    </>
  );
}

export default App;
