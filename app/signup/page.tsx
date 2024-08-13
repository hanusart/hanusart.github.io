export default function page() {
  return (
    <div className="max-w-screen-xl px-10">
      <form
        id="informationForm"
        action="post"
        className="bg-[#FFE7EF1A] border border-[#47195940] rounded-xl p-10 flex flex-col gap-10"
      >
        <div className="flex justify-around w-full gap-10">
          <div className="flex flex-col">
            <label htmlFor="firstName">نام*</label>
            <input className="w-[540px]" type="text" required />
          </div>
          <div className="flex flex-col">
            <label htmlFor="firstName">نام‌خانوادگی*</label>
            <input className="w-[540px]" type="text" required />
          </div>
        </div>
        <div className="flex justify-around w-full gap-10">
          <div className="flex flex-col w-[540px]">
            <label>تاریخ تولد* مثال ( ۱۳۹۹/۰۳/۰۴ )</label>
            <div className="flex gap-6 w-[540px]">
              <input type="number" placeholder="روز" required />
              <input type="number" placeholder="ماه" required />
              <input type="number" placeholder="سال" required />
            </div>
          </div>
          <div className="flex justify-between w-[540px]">
            <div className="flex flex-col w-[256px]">
              <label htmlFor="ostan">استان*</label>
              <input type="text" name="ostan" required />
            </div>
            <div className="flex flex-col w-[256px]">
              <label htmlFor="shahr">شهر*</label>
              <input type="text" name="shahr" required />
            </div>
          </div>
        </div>
        <div className="flex justify-around w-full gap-10">
          <div className="flex flex-col">
            <label htmlFor="phonenumber">شماره موبایل*</label>
            <input className="w-[540px]" type="number" name="phonenumber" />
          </div>
          <div className="flex flex-col">
            <label htmlFor="parentnumber">شماره تماس پدر یا مادر*</label>
            <input className="w-[540px]" type="number" name="parentnumber" />
          </div>
        </div>
        <div className="flex justify-around w-full gap-10">
          {/* <div className="flex flex-col">
            <label htmlFor="sabet">شماره تماس ثابت* ( کد تلفن ثبت شود )</label>
            <input className="w-[400px]" type="number" name="sabet" />
          </div> */}
          <div className="flex flex-col w-full">
            <label htmlFor="email">آدرس ایمیل</label>
            <input className="w-full" type="email" name="email" />
          </div>
        </div>
        <div className="flex justify-around w-full gap-10">
          <div className="flex flex-col w-[400px]">
            <label htmlFor="sabet">آیا قبلا کنکور داده اید؟*</label>
            <YesOrNo yes={false} />
          </div>
          <div className="flex justify-between w-[680px] gap-7">
            <div className="flex flex-col">
              <label>سال کنکور قبلی شما ( مثال ۱۴۰۲ )</label>
              <input className="w-[400px]" type="text" />
            </div>
            <div className="flex flex-col">
              <label>رشته متوسطه دوم*</label>
              <input className="w-[256px]" type="text" required />
            </div>
          </div>
        </div>
        <div className="flex justify-around w-full gap-10">
          <div className="flex flex-col w-[400px]">
            <label>آیا سهمیه دارید؟*</label>
            <YesOrNo yes />
          </div>
          <div className="flex flex-col justify-between w-[680px]">
            <label>نوع سهمیه خود را ذکر کنید ( مثال سهمیه جانبازان )</label>
            <input className="w-[680px]" type="text" />
          </div>
        </div>
        <div className="flex flex-col w-[1120px]">
          <label>سال کنکور قبلی رشته مورد هدف ( مثال طراحی صحنه )</label>
          <input className="w-[1120px]" type="text" />
        </div>
      </form>
      <button form="informationForm" type="submit" className="w-full h-[80px] bg-thispurple mt-10 rounded-xl text-thispink text-[25px] font-[600]">
        اعمال تغییرات
      </button>
    </div>
  );
}
function YesOrNo({ yes }: { yes: boolean }) {
  return (
    <div className="h-full flex justify-between text-[25px]">
      <div
        className={`flex h-full rounded-xl w-[190px] items-center justify-center ${
          yes
            ? "bg-thispurple text-thispink"
            : "bg-thispurple/10 text-[#4719594D]"
        }`}
      >
        بله
      </div>
      <div
        className={`flex h-full rounded-xl w-[190px] items-center justify-center ${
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
