import "./App.css";
import ImageSlider from "./Components/ImageSlider";
import NavBar from "./Components/NavBar";
import Bottom from "./Components/Bottom";

function App() {
  const slides = [
    { url: "./1.jpg", title: "Library" },
    { url: "./2.jpg", title: "Open Theatre" },
    { url: "./3.jpg", title: "Auditorium" },
    { url: "./4.jpg", title: "Social Group" },
    { url: "./5.jpg", title: "Photography" },
    { url: "./6.jpg", title: "Adventure" },
    { url: "./7.jpg", title: "Sports" },
  ];
  return (
    <>
      <NavBar />
      <ImageSlider slides={slides} />
      <Bottom />
    </>
  );
}

export default App;
