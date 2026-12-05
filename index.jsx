import { createRoot } from "react-dom/client";
import Parnt from "./copmponent/parnt.jsx";
import "./clobel.css";
import List from "./copmponent/List.jsx";
import List2 from "./copmponent/list2.jsx";
import List3 from "./copmponent/List3.jsx";
import { BrowserRouter, Route, Routes } from "react-router";
const root = createRoot(document.getElementById("root"));
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Parnt />}>
        <Route index  element={<List />}/>
        <Route path="List2"  element={<List2 />}/>
        <Route path="List3"  element={<List3 />}/>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
root.render(<App />);
