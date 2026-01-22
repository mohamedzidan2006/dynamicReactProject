import { BrowserRouter, Route, Routes } from "react-router-dom";
import ShopPage from "./component/ShopPage";
export default function App() {
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<ShopPage/>} ></Route>
      </Routes>
      </BrowserRouter>
    </div>
  )
}
