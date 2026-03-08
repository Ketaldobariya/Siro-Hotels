import './App.css';
import Footer from './components/footer';
import Header from './components/header';
import HomePage from './routes/home';

function App() {
  return (
    <div className="App">
      <Header/>
      <HomePage/>
      <Footer/>
    </div>
  );
}

export default App;
