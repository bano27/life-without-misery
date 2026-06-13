import 'bootstrap/dist/css/bootstrap.min.css';
import './styles.css';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BookingForm from './components/BookingForm';
import Quotes from './components/Quotes';
import Books from './components/Books';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <BookingForm />
        <Quotes />
        <Books />
      </main>
      <Footer />
    </>
  );
}

export default App;
