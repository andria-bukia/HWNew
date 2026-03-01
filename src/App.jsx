import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from "./comonents/Header/Header";
import Body from "./comonents/Body/Body";
import Footer from "./comonents/Footer/Footer";
import Register from "./comonents/RegisterPage/Register";


function App() {
  return (
    <BrowserRouter>
      <Header></Header>   
    <Routes>
      <Route path="/" element={<Body></Body>}></Route>
      <Route path="/footer" element={<Footer></Footer>}></Route>
      <Route path="/register" element={<Register></Register>}></Route>
    </Routes>
    </BrowserRouter>
      
      
      
  );
}

export default App;
