"use client";
import { useEffect, useState, useRef } from "react";
import PostPreview from "../components/blog/PostPreview";
import Slide from "../components/blog/Slide";
import Image from "next/image";
import blogData from "@/Data/blogData.json";
export default function Page() {
  const PrePosts = blogData;
  const SlideCount = PrePosts.length;
  const [currentSlide, setSlide] = useState(1);
  const slider = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const incrementSlide = () => {
      setSlide((prevSlide) => {
        const newSlide = prevSlide + 1;
        return newSlide > SlideCount ? 1 : newSlide;
      });
    };
    const intervalId = setInterval(incrementSlide, 3000);
    return () => clearInterval(intervalId);
  }, [SlideCount]);
  useEffect(() => {
    console.log(currentSlide);
    if (slider.current) {
      slider.current.style.right = `${-1200 * (currentSlide - 1)}px`; // Use template literal correctly
    }
  }, [currentSlide]);
  useEffect(() => {
    console.log(currentSlide);
    if (currentSlide >= SlideCount + 1) {
      setSlide(1);
    } else if (currentSlide <= 0) {
      setSlide(SlideCount);
    }
    if (slider.current) {
      slider.current.style.right = `${-1200 * (currentSlide - 1)}px`;
    }
  }, [currentSlide, SlideCount]);

  return (
    <div className="w-full flex flex-col items-center">
      <div className="flex h-[784px] relative overflow-hidden rounded-3xl mb-20 max-xl:scale-90 max-xl:-my-10 max-lg:scale-75 max-lg:-my-20 max-md:scale-50 max-md:-my-44 max-sm:scale-[30%] max-sm:-my-64">
        <div className="flex justify-between w-[1200px] p-10 mt-[310px]">
          <div
            className="h-10 w-10 z-20 hover:scale-125 cursor-pointer opacity-60"
            onClick={() => {
              setSlide((current) => current + 1);
            }}
          >
            <Image
              priority={true}
              src={"/pictures/blog/rightarrow.svg"}
              width={50}
              height={20}
              alt=""
            />
          </div>
          <div
            className="h-10 w-10 z-20 hover:scale-125 cursor-pointer opacity-60"
            onClick={() => {
              setSlide((current) => current - 1);
            }}
          >
            <Image
              priority={true}
              src={"/pictures/blog/leftarrow.svg"}
              width={50}
              height={20}
              alt=""
            />
          </div>
        </div>
        <div
          className="flex absolute w-fit transition-all ease-in-out duration-300"
          ref={slider}
        >
          {PrePosts.map((item, index) => (
            <Slide
              key={item.id}
              link={item.link}
              title={item.title}
              desc={item.desc}
              tags={item.tags}
              imgsrc={item.imgsrc}
            />
          ))}
        </div>
      </div>
      <div className="flex flex-wrap w-[100dvw] max-w-screen-xl justify-around gap-5 p-10">
        {PrePosts.map((item) => (
          <PostPreview
            key={item.id}
            link={item.link}
            title={item.title}
            desc={item.desc}
            tags={item.tags}
            imgsrc={item.imgsrc}
          />
        ))}
      </div>
    </div>
  );
}
