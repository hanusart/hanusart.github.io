import Image from "next/image";
export default function RotbeHayeBartar() {
  return (
    <div className="w-full mt-20 flex flex-col items-center">
      <div className="text-[48px]">رتبه های برتر خانواده هانوس</div>
      <div className="text-[20px] w-[627px] mt-5 text-center">
        لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده
        از طراحان گرافیک است.
      </div>
      <div className="flex w-fit overflow-hidden mt-10">
        <div className="flex gap-5 w-[3000px]">
          <Ranks imgsrc="/stockperson.png" name="فاطمه زهرا کریمی" rank="10" />
          <Ranks imgsrc="/stockperson.png" name="فاطمه زهرا کریمی" rank="10" />
          <Ranks imgsrc="/stockperson.png" name="فاطمه زهرا کریمی" rank="10" />
          <Ranks imgsrc="/stockperson.png" name="فاطمه زهرا کریمی" rank="10" />
          <Ranks imgsrc="/stockperson.png" name="فاطمه زهرا کریمی" rank="10" />
          <Ranks imgsrc="/stockperson.png" name="فاطمه زهرا کریمی" rank="10" />
          <Ranks imgsrc="/stockperson.png" name="فاطمه زهرا کریمی" rank="10" />
          <Ranks imgsrc="/stockperson.png" name="فاطمه زهرا کریمی" rank="10" />
        </div>
      </div>
    </div>
  );
}
function Ranks({
  name,
  imgsrc,
  rank,
}: {
  name: string;
  imgsrc: string;
  rank: string;
}) {
  return (
    <div className="flex flex-col items-center bg-[#D18BFF33] p-4 rounded-3xl text-[20px]">
      <Image
        className="rounded-2xl"
        src={imgsrc}
        width={200}
        height={10}
        alt=""
      />
      <div className="text-thislightpurple mt-5 mb-1">{name}</div>
      <div>رتبه {rank}</div>
    </div>
  );
}
