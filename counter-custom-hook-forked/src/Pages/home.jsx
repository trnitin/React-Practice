import { useState } from "react";
import Counter from "../Components/counter";
import { useCounterHook } from "../UseCustomHooks/useCounterHook";
import Slider from "../Components/slider";
import { useSliderHook } from "../UseCustomHooks/sliderHook";
const Home = () => {
  const [images, setImages] = useState([
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqvgPXMpzwyWnYkGbu-l8cOY136gV8BHgSLQ&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3Bx9W4OTA0-8Yugw9G0_AD2BJQD_YNsdaEEntlfKVCBopYLAdxDyag_JY7F3TyiSeyIA&usqp=CAU",
    "https://www.bocadolobo.com/en/inspiration-and-ideas/wp-content/uploads/2024/12/Aston-Martin-DB11.webp",
  ]);
  const { increment, count, decrement } = useCounterHook();
  const {
    increment: increment1,
    count: count1,
    decrement: decrement1,
  } = useCounterHook();
  const { activePage } = useSliderHook(images.length - 1, 5000);
  const { activePage: activePage1 } = useSliderHook(images.length - 1, 1000);

  return (
    <>
      <Slider activePage={activePage} images={images} />
      <Slider activePage={activePage1} images={images} />
      <Counter increment={increment} decrement={decrement} count={count} />
      <Counter increment={increment1} decrement={decrement1} count={count1} />
    </>
  );
};
export default Home;
