import PersonLineIntroduction from "./PersonLineIntroduction";
export default function TeamHanus() {
  const teamMembers: TeamMember[] = [
    createTeamMemberFromArray([
      "هانیه حاجی رمضانعلی",
      "دانشگاه الزهرا",
      "کارشناسی ارتباط تصویری",
      "موسس و سرپرست تیم هانوس",
      "/pictures/team/hanyeh.png",
      "bg-[#BEE1FF]",
      "border-[#BEE1FF]",
    ]),
    createTeamMemberFromArray([
      "فاطمه زهرا کریمی",
      "دانشگاه الزهرا",
      "کارشناسی ارتباط تصویری",
      "مسئول اجرایی تیم هانوس",
      "/pictures/team/fatemeh.png",
      "bg-[#FFCADB]",
      "border-[#FFCADB]",
    ]),
    createTeamMemberFromArray([
      "مرجان داداشی",
      "دانشگاه الزهرا",
      "کارشناسی ارتباط تصویری",
      "مسئول کلاس های هانوس",
      "/pictures/team/marjan.png",
      "bg-[#E6C3FF]",
      "border-[#E6C3FF]",
    ]),
    createTeamMemberFromArray([
      "بهار انصاری",
      "دانشگاه الزهرا",
      "کارشناسی ارتباط تصویری",
      "ادمین اینستاگرام هانوس",
      "/pictures/team/bahar.png",
      "bg-[#BEE1FF]",
      "border-[#BEE1FF]",
    ]),
    createTeamMemberFromArray([
      "مهستی کرمی",
      "دانشگاه الزهرا",
      "کارشناسی ارتباط تصویری",
      "ادمین کانال تلگرام هانوس",
      "/pictures/team/mahasti.png",
      "bg-[#E6C3FF]",
      "border-[#E6C3FF]",
    ]),
    createTeamMemberFromArray([
      "شیرین حاتم",
      "دانشگاه الزهرا",
      "کارشناسی ارتباط تصویری",
      "حسابدار هانوس",
      "/pictures/team/shirin.png",
      "bg-[#FFCADB]",
      "border-[#FFCADB]",
    ]),
  ];
  return (
    <div className="flex flex-col items-center mb-10">
      <div className="text-[48px] font-[600]">تیم هانوس</div>
      <div className="text-[30px] font-[400] opacity-75 w-[627px] mt-8 ">
        لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده
        از طراحان گرافیک است. 
      </div>
      <div className="gap-x-16 gap-y-10 mt-12 flex flex-wrap justify-center items-center max-w-screen-xl">
        {teamMembers.map((member, index) => (
          <PersonLineIntroduction
            key={index}
            name={member.name}
            field={member.field}
            university={member.university}
            role={member.role}
            imgsrc={member.imgsrc}
            bgColor={member.bgColor}
            borderColor={member.borderColor}
          />
        ))}
      </div>
    </div>
  );
}
interface TeamMember {
  name: string;
  university: string;
  field: string;
  role: string;
  imgsrc: string;
  bgColor: string;
  borderColor: string;
}
const createTeamMemberFromArray = (
  data: [string, string, string, string, string, string, string]
): TeamMember => ({
  name: data[0],
  university: data[1],
  field: data[2],
  role: data[3],
  imgsrc: data[4],
  bgColor: data[5],
  borderColor: data[6],
});
