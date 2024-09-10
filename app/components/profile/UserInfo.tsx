import Link from "next/link";
  export default function UserInfo({me}:{me:Partial<User>}) {
  console.log("me is111111", me);
  return (
    <div>
      <div className="flex flex-wrap gap-y-5 bg-thispink/10 border border-thispurple/25 p-10 mt-20 rounded-2xl">
        <Info name="نام" value={me.first_name} full={false} />
        <Info name="نام خانوادگی" value={me.last_name} full={false} />
        <Info
          name="تاریخ تولد"
          value={me.birth_year+"/" + me.birth_month+"/" + me.birth_day}
          full={false}
        />  
        <Info name="استان" value={me.province} full={false} />
        <Info name="شهر" value={me.city} full={false} />
        <Info name="شماره تماس" value={me.mobile2} full={false} />
        <Info name="شماره تماس پدر یا مادر" value={me.parent_mobile_number} full />
        <Info name="آدرس ایمیل" value={me.email} full />
        <Info name="آیا قبلا کنکور داده اید" value="خیر" full={false} />
        <Info name="سال کنکور قبلی شما" value={me.previous_konkur_year} full={false} />
        <Info name="رشته متوسطه دوم" value={me.high_school_major} full={false} />
        <Info name="رشته هدف" value={me.target_major} full={false} />
        <Info name="آیا سهمیه دارید" value="خیر" full={false} />
        <Info name="نوع سهمیه" value={me.quota_type} full={false} />
      </div>
      <Link
        className=" max-md:w-full max-md:h-fit py-4 max-md:text-[18px] flex items-center justify-center h-[80px] w-full p-10 bg-thispurple rounded-2xl md:mt-20 max-md:mt-5 text-[25px] text-thispink font-[600]"
        href={"/signup"}
      >
        ویرایش اطلاعات
      </Link>
    </div>
  );
}
function Info({
  name,
  value,
  full,
}: {
  name: string;
  value: string|undefined;
  full: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-1 text-[25px] font-[500] text-thispurple/70 max-md:w-full max-md:text-[18px] max-sm:flex-col max-md:items-start ${
        full ? "w-full" : "w-[50%]"
      }`}
    >
      <div className="opacity-80">{name}:</div>
      <div className="font-[600]">{value}</div>
    </div>
  );
}
