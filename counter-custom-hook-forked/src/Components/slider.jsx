// import { useState, useEffect } from "react";
// import { useSliderHook } from "../UseCustomHooks/sliderHook";
const Slider = ({ images, activePage }) => {
  //   const [images, setImages] = useState([
  //     "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqvgPXMpzwyWnYkGbu-l8cOY136gV8BHgSLQ&s",
  //     "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3Bx9W4OTA0-8Yugw9G0_AD2BJQD_YNsdaEEntlfKVCBopYLAdxDyag_JY7F3TyiSeyIA&usqp=CAU",
  //     "https://www.bocadolobo.com/en/inspiration-and-ideas/wp-content/uploads/2024/12/Aston-Martin-DB11.webp",
  //   ]);

  //   const { activePage } = useSliderHook(images.length - 1, 5000);
  //   const { activePage: activePage1 } = useSliderHook(images.length - 1, 1000);

  //   const [activePage, setActivePage] = useState(0);

  //   useEffect(() => {
  //     const id = setInterval(() => {
  //       setActivePage((prev) => {
  //         if (prev >= images.length - 1) {
  //           return 0;
  //         } else {
  //           return prev + 1;
  //         }
  //       });
  //     }, 3000);
  //     return () => clearInterval(id);
  //   }, []);

  return (
    <div>
      <img
        src={images[activePage]}
        height="300"
        width="500"
        style={{ transition: "100ms ease-in" }}
        alt="asd"
      />
      {/* <img src={images[activePage1]} height="300" width="500" alt="asd" /> */}
    </div>
  );
};

export default Slider;
