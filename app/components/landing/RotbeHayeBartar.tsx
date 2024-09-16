"use client";
import Image from "next/image";
// import Ranks from "@/Data/Ranks.json";
import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { getTopStudents } from "@/services/getTopStudents";
import { TopStudentType } from "@/Types/TopStudentType";
export default function RotbeHayeBartar() {
  // const AllRanks: any = [];
  const [data, setData] = useState<{ data: TopStudentType[] }>();
  useEffect(() => {
    const fetchRanks = async () => {
      try {
        const data = await getTopStudents();
        setData(data);
      } catch (error) {
        console.log("Failed to fetch blog posts.");
      }
    };
    fetchRanks();
  }, []);
  // Ranks.map((i, index) => {
  //   AllRanks.push(
  //     <Rank key={index} name={i.name} imgsrc={i.imgsrc} rank={i.rank} />
  //   );
  // });
  // Ranks.map((i, index) => {
  //   AllRanks.push(
  //     <Rank key={index} name={i.name} imgsrc={i.imgsrc} rank={i.rank} />
  //   );
  // });
  const SlideCount = data?.data?.length || 0;
  const [currentSlide, setSlide] = useState(1);
  const slider = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const incrementSlide = () => {
      setSlide((prevSlide) => {
        const newSlide = prevSlide + 1;
        if (newSlide > SlideCount + 4) {
          if (slider.current) {
            // @ts-ignore
            slider.current.style.right = null;
          }
        }
        return newSlide > SlideCount + 4 ? 4 : newSlide;
      });
    };
    const intervalId = setInterval(incrementSlide, 2000);
    return () => clearInterval(intervalId);
  }, [SlideCount]);
  useEffect(() => {
    // console.log(currentSlide);
    if (slider.current) {
      slider.current.style.right = `${-220 * (currentSlide - 1)}px`;
    }
  }, [currentSlide]);

  return (
    <div className="w-full mt-20 flex flex-col items-center max-md:px-5">
      <div className="text-[48px] font-[600] max-md:text-[32px] w-full text-center">
        رتبه های برتر خانواده هانوس
      </div>
      <div className="text-[30px] w-[627px] mt-8 text-center opacity-75 max-md:w-full max-md:text-[20px]">
        لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده
        از طراحان گرافیک است.
      </div>
      <div className="relative flex mt-10 h-[320px] w-full max-md:scale-75 max-md:mt-0">
        <div ref={slider} className="flex absolute slider">
          {data?.data?.map((rank) => (
            <Rank
              key={rank.id}
              name={rank.attributes.name}
              imgsrc={rank.attributes.avatar.data.attributes.url}
              rank={rank.attributes.rank}
            />
          ))}
          {data?.data?.map((rank) => (
            <Rank
              key={rank.id}
              name={rank.attributes.name}
              imgsrc={rank.attributes.avatar.data.attributes.url}
              rank={rank.attributes.rank}
            />
          ))}
          {data?.data?.map((rank) => (
            <Rank
              key={rank.id}
              name={rank.attributes.name}
              imgsrc={rank.attributes.avatar.data.attributes.url}
              rank={rank.attributes.rank}
            />
          ))}
        </div>
      </div>
      <Link
        href={"/ranks"}
        className="flex text-[25px] text-thislightpurple font-[600] w-full justify-end my-10 max-md:my-0"
      >
        <div className="flex items-center gap-2 max-md:scale-75 max-md:-ml-8">
          <div>مشاهده همه رتبه‌ها</div>
          <svg
            width="25"
            height="20"
            viewBox="0 0 41 35"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M37.6228 20.0806L9.05135 20.0806L18.4513 29.409C18.7191 29.6726 18.9317 29.9862 19.0768 30.3317C19.2218 30.6772 19.2965 31.0478 19.2965 31.4221C19.2965 31.7964 19.2218 32.167 19.0768 32.5126C18.9317 32.8581 18.7191 33.1717 18.4513 33.4353C17.916 33.9633 17.1919 34.2598 16.4371 34.2598C15.6822 34.2598 14.9581 33.9633 14.4228 33.4353L2.16563 21.2431C1.09253 20.1846 0.486299 18.7468 0.479919 17.2453C0.493824 15.7536 1.09947 14.3274 2.16563 13.2757L14.4228 1.08362C14.6892 0.821114 15.0051 0.613252 15.3524 0.471898C15.6997 0.330544 16.0717 0.258467 16.4472 0.259783C16.8226 0.2611 17.1941 0.335785 17.5404 0.479572C17.8867 0.623358 18.2011 0.833432 18.4656 1.0978C18.7302 1.36216 18.9396 1.67565 19.0821 2.02035C19.2245 2.36505 19.2971 2.73421 19.2958 3.10676C19.2945 3.47932 19.2192 3.84796 19.0743 4.19165C18.9294 4.53534 18.7177 4.84735 18.4513 5.10985L9.05135 14.4099L37.6228 14.4099C38.3805 14.4099 39.1073 14.7086 39.6431 15.2403C40.1789 15.7721 40.4799 16.4933 40.4799 17.2453C40.4799 17.9972 40.1789 18.7184 39.6431 19.2502C39.1073 19.7819 38.3805 20.0806 37.6228 20.0806Z"
              fill="#47195980"
            />
          </svg>
        </div>
      </Link>
    </div>
  );
}
function Rank({
  name,
  imgsrc,
  rank,
}: {
  name: string;
  imgsrc: string;
  rank: string;
}) {
  return (
    <div className="flex flex-col items-center bg-[#D18BFF33] p-4 rounded-3xl text-[20px] ml-[20px] w-[200px]">
      <Image
        className="rounded-2xl"
        src={process.env.NEXT_PUBLIC_API_URL + imgsrc}
        priority={true}
        width={200}
        height={10}
        alt=""
      />
      <div className="text-thislightpurple mt-5 mb-1">{name}</div>
      <div>رتبه {rank}</div>
    </div>
  );
}
// 20px (mr) + 32px (p) + 198px (image) = 250px
