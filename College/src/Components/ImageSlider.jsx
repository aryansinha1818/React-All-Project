/* eslint-disable react/prop-types */
import { useState } from "react";
import { IoIosArrowDropleft } from "react-icons/io";
import { IoIosArrowDropright } from "react-icons/io";

const ImageSlider = ({ slides }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const previous = () => {
    const isFirstSlide = currentIndex === 0;
    const newIndex = isFirstSlide ? slides.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  };
  const next = () => {
    const isLastSlide = currentIndex === slides.length - 1;
    const newIndex = isLastSlide ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  };
  return (
    <div className="image">
      <div
        className="image-content"
        style={{
          backgroundImage: `url(${slides[currentIndex].url})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          width: "50%",
          height: "500px",
        }}
      >
        <div className="leftArrow" onClick={previous}>
          <IoIosArrowDropleft />
        </div>
        <div className="rightArrow" onClick={next}>
          <IoIosArrowDropright />
        </div>
      </div>
    </div>
  );
};

export default ImageSlider;
