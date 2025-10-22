import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast"
import Home from "./pages/Home";
import WorkingOnIt from "./components/Working";
import ChatBot from "./pages/ChatBot";


const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/ai-chat" element={<ChatBot />} />
        <Route path="*" element={<WorkingOnIt />} />
      </Routes>
      <Toaster position="bottom-right" />
    </Router>
  )
}

export default App