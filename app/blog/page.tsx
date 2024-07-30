"use client";
import { useEffect, useState, useRef } from "react";
import PostPreview from "../components/blog/PostPreview";
import Slide from "../components/blog/Slide";
import Image from "next/image";

export default function Page() {
  const PrePosts = [
    [
      "",
      "هر آنچه که باید درباره‌ی شب پرستاره باید بدانید ...",
      "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.",
      ["گرافیک دیزاین", "خلاقیت تصویری"],
      "/pictures/blog/1.png",
    ],
    [
      "",
      "سینما و تاثیر مستقیم آن بر دستاورد های فرهنگی جامعه",
      "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.",
      ["گرافیک دیزاین", "خلاقیت تصویری"],
      "/pictures/blog/2.png",
    ],
    [
      "",
      "درس‌های بازاریابی از سالوادور فیلیپ دالی",
      "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.",
      ["گرافیک دیزاین", "خلاقیت تصویری"],
      "/pictures/blog/3.png",
    ],
    [
      "",
      "تاریخچه رسم الخط قرآن و سیر تحول آن",
      "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.",
      ["گرافیک دیزاین", "خلاقیت تصویری", "گالری آثار"],
      "/pictures/blog/4.png",
    ],
    [
      "",
      "ژان ژاک روسو فیلسوفی تاثیرگذار در امر تعلیم و تربیت",
      "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.",
      ["درک عمومی هنر"],
      "/pictures/blog/5.png",
    ],
    [
      "",
      "چگونه فریدا کالو به محبوب ترین نقاش زن تبدیل شد؟",
      "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.",
      ["خلاقیت تصویری"],
      "/pictures/blog/6.png",
    ],
  ];
  const SlideCount = PrePosts.length;
  const [currentSlide, setSlide] = useState(1);
  //const slider = document.getElementById("slider");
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
    <div className="max-w-[1200px]">
      <div className="flex h-[784px] relative overflow-hidden rounded-3xl mb-20">
        <div className="flex justify-between w-[1200px] p-10 mt-[310px]">
          <div
            className="h-10 w-10 z-20 hover:scale-125 cursor-pointer opacity-60"
            onClick={() => {
              setSlide((current) => current + 1);
            }}
          >
            <Image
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
              src={"/pictures/blog/leftarrow.svg"}
              width={50}
              height={20}
              alt=""
            />
          </div>
        </div>
        <div
          className="flex absolute w-fit transition-all ease-in-out duration-300"
          //id="slider"
          ref={slider}
        >
          {PrePosts.map((item, index) => (
            <Slide
              key={index}
              link={item[0].toString()}
              title={item[1].toString()}
              desc={item[2].toString()}
              tags={item[3]}
              imgsrc={item[4].toString()}
            />
          ))}
        </div>
      </div>
      <div className="flex flex-wrap max-w-screen-xl justify-between gap-y-5">
        {PrePosts.map((item, index) => (
          <PostPreview
            key={index}
            link={item[0].toString()}
            title={item[1].toString()}
            desc={item[2].toString()}
            tags={item[3]}
            imgsrc={item[4].toString()}
          />
        ))}
      </div>
    </div>
  );
}
