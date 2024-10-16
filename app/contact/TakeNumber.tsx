"use client";
import { useState, useEffect } from "react";

export default function TakeNumber() {
  const [number, setNumber] = useState<string>("");
  const [showMessage, setShowMessage] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (showMessage) {
      setIsVisible(true);
      const timer = setTimeout(() => {
        setIsVisible(false);
      }, 4700);
      return () => clearTimeout(timer);
    }
  }, [showMessage]);

  function checkNumber() {
    if (number !== "" && (number.length == 11 || number.length == 10)) {
      setShowMessage(true);
      setTimeout(() => {
        setShowMessage(false);
      }, 5000);
    }
  }

  return (
    <div className="flex gap-5 w-full justify-center max-md:flex-col">
      <div
        className={`z-[600] md:text-[18px] fixed w-[80%] break-words bg-thisdarkgreen text-thislightgreen top-10 left-1/2 transform -translate-x-1/2 rounded-lg px-3 md:px-10 py-5 transition-opacity duration-300 ${
          isVisible ? "opacity-100" : "opacity-0"
        } ${showMessage ? "" : "pointer-events-none"}`}
      >
        شماره با موفقیت ثبت شد. از شکیبایی شما سپاس گذاریم.
      </div>
      <input
        className="w-full  md:py-5 #4719591A bg-[#4719591A] text-left"
        type="string"
        name="phone"
        id=""
        onChange={(e) => {
          setNumber(e.target.value);
        }}
      />
      <button
        onClick={() => checkNumber()}
        className="bg-thispurple text-nowrap text-[#FFE7EF] rounded-xl px-8 text-[30px] py-3 max-md:text-[20px]"
      >
        ثبت شماره
      </button>
    </div>
  );
}
