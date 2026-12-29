import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { FragranceIndex } from "./components/FragranceIndex";
import { Philosophy } from "./components/Philosophy";
import { Notes } from "./components/Notes";
import { Craft } from "./components/Craft";
import { Film } from "./components/Film";
import { Footer } from "./components/Footer";

function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <FragranceIndex />
        <Philosophy />
        <Notes />
        <Craft />
        <Film />
      </main>
      <Footer />
    </>
  );
}

export default App;
