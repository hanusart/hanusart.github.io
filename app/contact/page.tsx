import Image from "next/image";
import Link from "next/link";
export default function Page() {
  return (
    <div>
      <div className="bg-[#7DBEFF1A] w-full rounded-2xl flex px-10 py-20 max-w-screen-xl">
        <div className="flex flex-col text-right justify-between">
          <div>
            <div className="text-[60px]">پاسخگوی هانوس بفرمایید!</div>
            <div className="text-[30px] text-thislightpurple w-[70%]">
              لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
              استفاده از طراحان گرافیک است.
            </div>
          </div>
          <div className="flex text-[30px] gap-5">
            <button className="bg-thispurple px-6 rounded-2xl text-thispink h-[80px]">
              ارتباط با مشاور
            </button>
            <button className="border px-6 border-thispurple rounded-2xl h-[80px]">
              کانال تلگرام
            </button>
          </div>
        </div>
        <Image src={"/customer-service.png"} height={1} width={412} alt="" />
      </div>
      <div className="flex justify-between mt-20">
        <ContactCard
          name="ایمیل"
          imgsrc="/email-buble.png"
          address="Hanus.artschool"
          link=""
        />
        <ContactCard
          name="اینستاگرام"
          imgsrc="/instagram-buble.png"
          address="Hanus.artschool"
          link=""
        />
        <ContactCard
          name="تلگرام"
          imgsrc="/telegram-buble.png"
          address="Hanus.artschool"
          link=""
        />
      </div>
    </div>
  );
}
function ContactCard({
  imgsrc,
  link,
  name,
  address,
}: {
  imgsrc: string;
  link: string;
  name: string;
  address: string;
}) {
  return (
    <Link
      href={link}
      className="group flex bg-[#D18BFF1A] hover:bg-[#7DBEFF1A] w-[30%] h-[150px] items-center justify-around rounded-2xl px-5"
    >
      <div className="w-[90px] group-hover:w-[60px] group-hover:mt-[-150px]">
        <Image
          src={imgsrc}
          layout="responsive"
          width={100}
          height={100}
          alt=""
        />
      </div>
      <div className="w-[65%] group-hover:mr-[-50%]">
        <div className="font-black text-[30px]">{name}</div>
        <div className="h-0 overflow-hidden group-hover:h-fit">{address}</div>
      </div>
    </Link>
  );
}
