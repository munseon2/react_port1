import { BrowserRouter, Route, Routes } from "react-router-dom";
import './App.css';
import HomeView from "./views/HomeView";
import SubPage from "./views/SubPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomeView />} />
        <Route path="/subpage1" element={<SubPage />} />
      </Routes>
    </BrowserRouter>  
    
  );
}

export default App;
