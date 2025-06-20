import "./App.css";
import Navbar from "./Components/Navbar";
import Contact from "./Pages/Contact";
import Footer from "./Pages/Footer";
import Home from "./Pages/Home";
import Skill from "./Pages/Skill";
import UserFeed from "./Pages/UserFeed";
import WorkedOn from "./Pages/WorkedOn";
import WorkProcess from "./Pages/WorkProcess";

function App() {
  return (
    <div className="dark:bg-gray-900">
      <Navbar />
      <div id="home">
        <Home />
      </div>
      <div id="skill">
        <Skill />
      </div>
      <div id="workedon">
        <WorkedOn />
      </div>
      <div id="process">
        <WorkProcess />
      </div>
      <div id="contact">
        <Contact />
      </div>
      <div id="feed">
        <UserFeed />
      </div>

      <Footer />
    </div>
  );
}

export default App;
