export default function page() {
  return (
    <div className="w-full">
      <form
        id="informationForm"
        action="post"
        className="bg-[#FFE7EF1A] border border-[#47195940] rounded-xl p-10 max-md:p-5 flex flex-col gap-10 max-md:gap-6 text-[24px] max-md:text-[16px]"
      >
        <div className="flex justify-around w-full gap-10 max-md:gap-6 max-md:flex-col">
          <div className="flex flex-col">
            <label htmlFor="firstName">نام*</label>
            <input className="w-[540px] max-md:w-full" type="text" required />
          </div>
          <div className="flex flex-col">
            <label htmlFor="firstName">نام‌خانوادگی*</label>
            <input className="w-[540px] max-md:w-full" type="text" required />
          </div>
        </div>
        <div className="flex justify-around w-full gap-10 max-md:gap-6 max-md:flex-col">
          <div className="flex flex-col w-[540px] max-md:w-full ">
            <label>تاریخ تولد* مثال ( ۱۳۹۹/۰۳/۰۴ )</label>
            <div className="flex gap-6 w-[540px] max-md:w-full max-md:gap-1">
              <input type="number" placeholder="روز" required />
              <input type="number" placeholder="ماه" required />
              <input type="number" placeholder="سال" required />
            </div>
          </div>
          <div className="flex justify-between w-[540px] max-md:w-full max-md:flex-col gap-y-6">
            <div className="flex flex-col w-[256px] max-md:w-full">
              <label htmlFor="ostan">استان*</label>
              <input type="text" name="ostan" required />
            </div>
            <div className="flex flex-col w-[256px] max-md:w-full">
              <label htmlFor="shahr">شهر*</label>
              <input type="text" name="shahr" required />
            </div>
          </div>
        </div>
        <div className="flex justify-around w-full gap-10 max-md:gap-6 max-md:flex-col">
          <div className="flex flex-col">
            <label htmlFor="phonenumber">شماره موبایل*</label>
            <input
              className="w-[540px] max-md:w-full"
              type="number"
              name="phonenumber"
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="parentnumber">شماره تماس پدر یا مادر*</label>
            <input
              className="w-[540px] max-md:w-full"
              type="number"
              name="parentnumber"
            />
          </div>
        </div>
        <div className="flex justify-around w-full gap-10 max-md:gap-6">
          {/* <div className="flex flex-col">
            <label htmlFor="sabet">شماره تماس ثابت* ( کد تلفن ثبت شود )</label>
            <input className="w-[400px]" type="number" name="sabet" />
          </div> */}
          <div className="flex flex-col w-full">
            <label htmlFor="email">آدرس ایمیل</label>
            <input className="w-full" type="email" name="email" />
          </div>
        </div>
        <div className="flex justify-around w-full gap-10 max-md:gap-6 max-md:flex-col">
          <div className="flex flex-col w-[400px] max-md:w-full">
            <label htmlFor="sabet">آیا قبلا کنکور داده اید؟*</label>
            <YesOrNo yes={false} />
          </div>
          <div className="flex justify-between w-[680px] max-md:w-full gap-7 max-md:flex-col">
            <div className="flex flex-col">
              <label>سال کنکور قبلی شما ( مثال ۱۴۰۲ )</label>
              <input className="w-[400px] max-md:w-full" type="text" />
            </div>
            <div className="flex flex-col">
              <label>رشته متوسطه دوم*</label>
              <input className="w-[256px] max-md:w-full" type="text" required />
            </div>
          </div>
        </div>
        <div className="flex justify-around w-full gap-10 max-md:gap-6 max-md:flex-col">
          <div className="flex flex-col w-[400px] max-md:w-full">
            <label>آیا سهمیه دارید؟*</label>
            <YesOrNo yes />
          </div>
          <div className="flex flex-col justify-between w-[680px] max-md:w-full">
            <label>نوع سهمیه خود را ذکر کنید ( مثال سهمیه جانبازان )</label>
            <input className="w-[680px] max-md:w-full" type="text" />
          </div>
        </div>
        <div className="flex flex-col  w-[1120px] max-md:w-full ">
          <label>رشته مورد هدف ( مثال طراحی صحنه )</label>
          <input className=" w-[1120px] max-md:w-full " type="text" />
        </div>
      </form>
      <button
        form="informationForm"
        type="submit"
        className="bg-thispurple px-6 rounded-xl w-full mt-5 text-[30px] max-md:text-[20px] text-thispink h-[80px] flex justify-center items-center max-md:w-full max-md:h-fit py-4"
      >
        اعمال تغییرات
      </button>
    </div>
  );
}
function YesOrNo({ yes }: { yes: boolean }) {
  return (
    <div className="h-full flex justify-between text-[25px] max-md:text-[18px] gap-2">
      <div
        className={`flex h-full rounded-xl w-[190px] items-center justify-center py-3 max-md:w-full ${
          yes
            ? "bg-thispurple text-thispink"
            : "bg-thispurple/10 text-[#4719594D]"
        }`}
      >
        بله
      </div>
      <div
        className={`flex h-full rounded-xl w-[190px] items-center justify-center py-3 max-md:w-full ${
          yes
            ? "bg-thispurple/10 text-[#4719594D]"
            : "bg-thispurple text-thispink"
        }`}
      >
        خیر
      </div>
    </div>
  );
}
