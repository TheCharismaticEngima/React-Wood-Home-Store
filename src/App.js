import {Routes, Route, BrowserRouter} from 'react-router-dom';
import './App.css';
import Navbar from './Components/Navbar/Navbar.jsx';
import ShopCategory from './Pages/ShopCategory';
import LoginSignup from './Pages/LoginSignup';
import Shop from './Pages/Shop';
import Product from './Pages/Product';
import Cart from './Pages/Cart';
import Footer from './Components/Footer/Footer.jsx';
import ShopContextProvider from './Context/ShopContext';

function App() {
  return (
    <div className="App">
      <ShopContextProvider>
        <BrowserRouter>
          <Navbar/>
            <Routes>
                <Route path = '/' element = {<Shop/>} />
                
                {/* Categories - Passing props to the same component */}
                <Route path = '/living' element = {<ShopCategory category = "living"/>} />
                <Route path = '/bedroom' element = {<ShopCategory category = "bedroom"/>} />
                <Route path = '/decor' element = {<ShopCategory category = "decor" />} />
                
                {/* Dynamic Product Route */}
                <Route path= '/product' element = {<Product/>} >
                  <Route path = ':productId' element = {<Product/>} />
                </Route>

                {/* Utility Pages */}
                <Route path = '/Cart' element = {<Cart/>} />
                <Route path = '/LoginSignup' element = {<LoginSignup/>} />
              </Routes>
              <Footer />
        </BrowserRouter>
      </ShopContextProvider>
    </div>
  );
}

export default App;
