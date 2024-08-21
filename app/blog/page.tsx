"use client";
import { useEffect, useState, useRef } from "react";
import PostPreview from "../components/blog/PostPreview";
import Slide from "../components/blog/Slide";
import Image from "next/image";
import { getBlogPosts } from "@/services/getBlogPosts";
import { BlogPostType } from "@/Types/BlogPostType";
import markdownUtils from "@/utilities/markdownUtils";

export default function Page() {
  const [data, setData] = useState<{ data: BlogPostType[] }>();
  useEffect(() => {
    const fetchBlogPosts = async () => {
      try {
        const data = await getBlogPosts();
        setData(data);
      } catch (error) {
        console.log("Failed to fetch blog posts.");
      }
    };
    fetchBlogPosts();
  }, []);
  const SlideCount = data?.data.length;
  const [currentSlide, setSlide] = useState(1);
  const slider = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const incrementSlide = () => {
      if (SlideCount) {
        setSlide((prevSlide) => {
          const newSlide = prevSlide + 1;
          return newSlide > SlideCount ? 1 : newSlide;
        });
      }
    };
    const intervalId = setInterval(incrementSlide, 3000);
    return () => clearInterval(intervalId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentSlide]);

  useEffect(() => {
    // console.log(currentSlide);
    if (SlideCount) {
      if (currentSlide >= SlideCount + 1) {
        setSlide(1);
      } else if (currentSlide <= 0) {
        setSlide(SlideCount);
      }
    }
    if (slider.current && SlideCount) {
      const parentWidth = slider.current.offsetWidth / SlideCount;
      // console.log(parentWidth); // Get the parent's width
      slider.current.style.right = `${-parentWidth * (currentSlide - 1)}px`;
    }
  }, [currentSlide, SlideCount]);

  return (
    <div className="w-full flex flex-col items-center">
      <div className="flex md:h-[784px] max-md:w-screen max-md:aspect-square relative overflow-hidden xl:rounded-3xl mb-20">
        <div className="flex justify-between max-w-[1200px] w-screen px-10 mt-[350px] max-md:mt-[48vw] max-md:px-5">
          <div
            className="max-h-10 h-[7vw] aspect-square z-20 hover:scale-125 cursor-pointer opacity-60 relative"
            onClick={() => {
              setSlide((current) => current + 1);
            }}
          >
            <Image
              priority={true}
              src={"/pictures/blog/rightarrow.svg"}
              fill
              alt=""
            />
          </div>
          <div
            className="max-h-10 h-[7vw] aspect-square z-20 hover:scale-125 cursor-pointer opacity-60 relative"
            onClick={() => {
              setSlide((current) => current - 1);
            }}
          >
            <Image
              priority={true}
              src={"/pictures/blog/leftarrow.svg"}
              fill
              alt=""
            />
          </div>
        </div>
        <div
          className="flex absolute w-fit transition-all ease-in-out duration-300"
          ref={slider}
        >
          {Array.isArray(data?.data) &&
            data.data.map((item: BlogPostType) => (
              <Slide
                key={item.id}
                link={`/blog/post/${item.id}`}
                title={item.attributes.title}
                desc={
                  markdownUtils.processMarkdown(item.attributes.description) +
                  "..."
                }
                tags={item.attributes.tag.data.categories}
                imgsrc={item.attributes.picture.data.attributes.url}
              />
            ))}
        </div>
      </div>
      <div className="flex flex-wrap md:w-screen max-w-screen-xl justify-around gap-5 p-10">
        {Array.isArray(data?.data) &&
          data.data.map((item: BlogPostType) => (
            <PostPreview
              key={item.id}
              link={`/blog/post/${item.id}`}
              title={item.attributes.title}
              desc={item.attributes.description}
              tags={item.attributes.tag.data.categories}
              imgsrc={item.attributes.picture.data.attributes.url}
            />
          ))}
      </div>
    </div>
  );
}
