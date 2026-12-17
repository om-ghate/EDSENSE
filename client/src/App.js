import { Route, Routes, Navigate } from "react-router-dom";
import Main from "./components/Main/Main";
import Signup from "./components/Singup";
import Login from "./components/Login";
import Landing from "./components/Landing";
import Test from "./components/Test/Test";

function App() {
  const user = localStorage.getItem("token");
  const payload = localStorage.getItem("payload");

  return (
    <Routes>
      <Route path="/" exact element={<Landing />} />
      {user && payload && <Route path="/main" exact element={<Main />} />}
      {user && payload && <Route path="/test" exact element={<Test />} />}
      <Route path="/signup" exact element={<Signup />} />
      <Route path="/login" exact element={<Login />} />
      <Route path="*" element={<Navigate replace to="/" />} />
    </Routes>
  );
}

export default App;
