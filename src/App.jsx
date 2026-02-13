import logo from './logo.svg';
import './App.css';
import {
  BrowserRouter as Router,
  Switch,
  Route,
  Link
} from "react-router-dom";
import Home from './Pages/Home';
import About from './Pages/About';
import Navbar from './Component/Navbar';
import Container from '@mui/material/Container';
import Portfolio from './Pages/Portfolio';
import Contact from './Pages/Contact';
import Pricing from './Pages/Pricing';
import Footer from './Component/Footer';
function App() {
  return (
// https://spike-nextjs-pro-dark.vercel.app/frontend-pages/homepage
    <div className="App">
      <Router>
        <Navbar/>
        <Switch>
          <Route path="/pricing">
            <Pricing />
          </Route>
          <Route path="/contact">
            <Contact />
          </Route>
          <Route path="/portfolio">
            <Portfolio />
          </Route>
          <Route path="/about">
            <About />
          </Route>
          <Route path="/">
            <Home />
          </Route>
        </Switch>
        <Footer/>
      </Router>
    </div>
  );
}

export default App;
