import Link from "next/link";
export default function UserInfo() {
  return (
    <div>
      <div className="flex flex-wrap gap-y-5 bg-thispink/10 border border-thispurple/25 p-10 mt-20 rounded-2xl">
        <Info name="نام" value="فاطمه زهرا" full={false} />
        <Info name="نام خانوادگی" value="کریمی" full={false} />
        <Info name="تاریخ تولد" value="۱۳۷۹/۰۷/۱۰" full={false} />
        <Info name="استان" value="تهران" full={false} />
        <Info name="شهر" value="تهران" full={false} />
        <Info name="شماره تماس" value="۰۹۱۹۸۹۳۹۲۹۵۹" full={false} />
        <Info name="شماره تماس پدر یا مادر" value="۰۹۱۹۸۹۳۹۲۹۵۹" full />
        <Info name="آدرس ایمیل" value="Fatemehzahra@gmail.com" full />
        <Info name="آیا قبلا کنکور داده اید" value="خیر" full={false} />
        <Info name="سال کنکور قبلی شما" value="-" full={false} />
        <Info name="رشته متوسطه دوم" value="گرافیک" full={false} />
        <Info name="رشته هدف" value="ارتباط تصویری" full={false} />
        <Info name="آیا سهمیه دارید" value="خیر" full={false} />
        <Info name="نوع سهمیه" value="-" full={false} />
      </div>
      <Link
        className="flex items-center justify-center h-[80px] w-full p-10 bg-thispurple rounded-2xl mt-20 text-[25px] text-thispink font-[600]"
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
  value: string;
  full: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-1 text-[25px] font-[500] text-thispurple/50 ${
        full ? "w-full" : "w-[50%]"
      }`}
    >
      <div>{name}:</div>
      <div>{value}</div>
    </div>
  );
}
