import './App.css';
import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";
import LoginPage from './Pages/LoginPage/LoginPage'
import HomePage from './Pages/HomePage/HomePage'
import ShopPage from './Pages/ShopPage/ShopPage'
import ContactPage from './Pages/ContactPage/ContactPage'
import ErrorPage from './Pages/ErrorPage/ErrorPage'
import RegisterPage from './Pages/RegisterPage/RegisterPage'
import LayOut from './LayOut/LayOut';
import LoggedIn from './Components/LoggedIn/LoggedIn';
import NotLoggedIn from './Components/LoggedIn/NotLoggedIn/NotLoggedIn';


function App() {
  return (
    <div className="App">

    <BrowserRouter>
        <Routes>
            <Route path='/' element={<LayOut />}>
              <Route path=' ' element={<NotLoggedIn><Outlet/></NotLoggedIn>}>
                <Route path="login" element={<LoginPage />} />
                <Route path="signup" element={<RegisterPage />} />
              </Route>
              <Route path='' element={<LoggedIn><Outlet/></LoggedIn>}>
                <Route index element={<HomePage />} />
                <Route path="shop" element={<ShopPage />} />
                <Route path="contact" element={<ContactPage />} />
                <Route path="*" element={<ErrorPage />} />
              </Route>
            </Route>
        </Routes>
    </BrowserRouter>
      
    </div>
  );
}

export default App;
