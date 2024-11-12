import React from "react";
import { useLottie } from "lottie-react";
import test from "/public/animations/test.json"; // Đường dẫn đúng đến file JSON của bạn

const AnimationComponent = () => {
  const options = {
    animationData: test,  // Dữ liệu animation
    loop: true            // Lặp animation
  };

  // Sử dụng hook useLottie để lấy View animation
  const { View } = useLottie(options);

  return <div style={{ width: 300, height: 300 }}>{View}</div>; // Hiển thị animation trong thẻ div
};

export default AnimationComponent;