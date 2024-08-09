import InfoBox from "../components/InfoBox";
import Image from "next/image";
import TeamHanus from "../components/TeamHanus";
export default function page() {
  const ErtebatBaMoshaver = {
    link: "",
    name: "ارتباط با مشاور ",
  };
  const ChannelTelegram = {
    link: "",
    name: "کانال تلگرام",
  };
  const TamasBaMa = {
    link: "",
    name: "تماس با ما",
  };
  return (
    <div className="max-w-screen-xl px-10">
      <InfoBox
        title="درباره‌ی ما"
        desc={
          <span className="opacity-50">
            به سایت هانوس خوش آمدید! ما تیمی از متخصصان و علاقمندان به هنر هستیم
            که با هدف کمک به داوطلبان کنکور هنر تشکیل شده‌ایم. سایت ما منابع،
            مشاوره‌ها و نیاز های یک کنکوری را برای هنرجویانی که قصد دارند در
            مسیر کنکور هنر به اهداف رنگی خود برسند، ارائه می‌دهد.
          </span>
        }
        imgsrc="/pictures/InfoBoxPic/InfoBoxPic08.png"
        bgColor="bg-[#D18BFF1A]"
        hasButtons
        primaryButton={ErtebatBaMoshaver}
        secondaryButton={ChannelTelegram}
        PictureLeft={false}
      />
      <InfoBox
        title="ماموریت ما"
        desc={
          <span className="opacity-50">
            ماموریت ما ارائه‌ی تمامی خدماتی هست که در سال کنکور هنر به آنها نیاز
            دارید ؛ مخصوصا ارائه ی محتوای آموزشی با کیفیت و مشاوره و برنامه ریزی
            تا روز کنکور و تمامی این فعالیت ها جهت این می باشد که در کنار هانوس
            ، مسیر پر فراز و نشیب شما هموار تر از اون چیزی بشه که فکرشو میکنید.
          </span>
        }
        imgsrc="/pictures/InfoBoxPic/InfoBoxPic07.png"
        bgColor="bg-[#FAFFF0]"
        PictureLeft
        hasButtons={false}
        primaryButton={null}
        secondaryButton={null}
      />
      <InfoBox
        title="خدمات ما"
        desc={
          <div>
            <div className="mb-5">
              <span className="font-[500]">کلاسهای آموزشی: </span>
              <span className="opacity-50">
                مجموعه ی هانوس ، کلاسهای آموزشی را با بهترین اساتید به همراه روش
                های نوین آموزشی در اختیار شما قرار میدهد.
              </span>
            </div>
            <span className="font-[500]">مشاوره و برنامه ریزی: </span>
            <span className="opacity-50">
              تیم مشاوران ما آماده‌اند تا هنردوستان را به صورت شخصی و با توجه به
              موقعیتی و شرایطی که در آن هستند هدایت کرده و در انتخاب منابع درست
              و شیوه مطالعه دروس کنکور هنر، تکنیک‌های موفقیت و … شما را راهنمایی
              کنند.
            </span>
          </div>
        }
        imgsrc="/pictures/InfoBoxPic/InfoBoxPic06.png"
        bgColor="bg-[#7DBEFF1A]"
        PictureLeft={false}
        hasButtons={false}
        primaryButton={null}
        secondaryButton={null}
      />
      <InfoBox
        title="تیم ما"
        desc={
          <span className="opacity-50">
            تیم ما شامل اساتید مجرب، مشاوران تحصیلی و هنرجویان موفقی است که
            تجربه ی گذراندم مسیر کنکور هنر را خودشان به بهترین نحو داشتند و دانش
            خود را برای کمک به دانش‌آموزان به جون و دل به اشتراک می‌گذارند. هر
            یک از اعضای تیم هانوس با تعهد به نزدیک کردن هنرجویان به اهدافشون ،
            به دنبال ایجاد فرصتی برابر برای تمامی علاقه‌مندان به هنر هستند.
          </span>
        }
        imgsrc="/pictures/InfoBoxPic/InfoBoxPic05.png"
        bgColor="bg-[#FFE7EF80]"
        hasButtons
        PictureLeft
        primaryButton={TamasBaMa}
        secondaryButton={ChannelTelegram}
      />
      <TeamHanus />
      <InfoBox
        title={<div className="text-thisdarkgreen">ارزش‌های ما</div>}
        desc={
          <span className="text-[#355C4680]">
            هانوس ، در جست و جوی هنرمندان آینده ما بر این باوریم که هر فردی با
            تلاش و هدایت درست می‌تونه به موفقیت دست یابد. ارزش‌های اصلی ما تعهد
            به کیفیت، شفافیت، همکاری و احترام به هنرجویان و خانواده ی آنها است.
            ما به تمام دانش‌آموزان خود اعتماد داریم و برای رشد و پیشرفت آن‌ها در
            مسیر هنری‌شان، از هیچ تلاشی فروگذار نمی‌کنیم.
          </span>
        }
        imgsrc="/pictures/InfoBoxPic/InfoBoxPic02.png"
        bgColor="bg-[#FAFFF0]"
        PictureLeft={false}
        hasButtons={false}
        primaryButton={null}
        secondaryButton={null}
      />
      <InfoBox
        title="دستاوردهای ما"
        desc={
          <>
            <Points
              text="آموزش بالای ۵۰۰ دانش‌آموز"
              imgsrc="/pictures/property/student.svg"
            />
            <Points
              text="نرخ قبولی بالا"
              imgsrc="/pictures/property/star.svg"
            />
            <Points
              text="همکاری با اساتید برجسته"
              imgsrc="/pictures/property/person.svg"
            />
            <Points
              text="داشتن تاییدیه از وزارت علوم"
              imgsrc="/pictures/property/badge.svg"
            />
            <div className="opacity-50 mt-10">
              دستاورهای ما نه تنها افتخار، بلکه انگیزه‌ای برای ادامه مسیر و
              ارائه خدمات بهتر به جامعه هنری کشور می‌باشند.
            </div>
          </>
        }
        imgsrc="/pictures/InfoBoxPic/InfoBoxPic01.png"
        bgColor="bg-[#7DBEFF1A]"
        PictureLeft
        hasButtons={false}
        primaryButton={null}
        secondaryButton={null}
      />
    </div>
  );
}
function Points({ text, imgsrc }: { text: string; imgsrc: string }) {
  return (
    <div className="flex gap-5 mt-4">
      <Image src={imgsrc} width={30} height={30} alt="" />
      <div className="text-[30px] font-[500]">{text}</div>
    </div>
  );
}
