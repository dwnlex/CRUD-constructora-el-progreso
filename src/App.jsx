import Header from './components/Header';
import Navbar from './components/Navbar';
import SeccionProyectos from './components/SeccionProyectos';
import SeccionVenta from './components/SeccionVenta';
import SeccionContacto from './components/SeccionContacto';
import Footer from './components/Footer';
import styles from './App.module.css';

export default function App() {
  return (
    <>
      {/* Skip link para accesibilidad */}
      <a href="#main-content" className="sr-only">
        Saltar al contenido principal
      </a>

      <Header />
      <Navbar />

      <main id="main-content" className={styles.main}>
        <div className="container">
          <SeccionProyectos />
          <SeccionVenta />
          <SeccionContacto />
        </div>
      </main>

      <Footer />
    </>
  );
}
