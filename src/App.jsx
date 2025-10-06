import Navbar from './components/Navbar'
import Manager from './components/Manager'
import Footer from './components/Footer'

function App() {
  return (
    // 1. Make the main container a flex column that fills the screen
    <div className="flex flex-col min-h-screen">
      <Navbar />

      {/* 2. Create a main content area that grows to fill space */}
      <main className="flex-grow [background:radial-gradient(125%_125%_at_50%_10%,#000_55%,#93f_100%)]">
        <Manager />
      </main>

      <Footer />
    </div>
  );
}

export default App;
