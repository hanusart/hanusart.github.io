import { cookies } from "next/headers";
import { handleUserInfo } from "../actions";
import { getMe } from "@/services/getMe";

export default async function page() {
  const token = cookies().get("token");
  let me: Partial<User> = {};
  if (token) {
    me = await getMe(token.value);
  }
  return (
    <div className="w-full">
      <form
        id="informationForm"
        action={handleUserInfo}
        className="bg-[#FFE7EF1A] border border-[#47195940] rounded-xl p-10 max-md:p-5 flex flex-col gap-10 max-md:gap-6 text-[24px] max-md:text-[16px]"
      >
        <div className="flex justify-around w-full gap-10 max-md:gap-6 max-md:flex-col">
          <div className="flex flex-col">
            <label htmlFor="first_name">نام*</label>
            <input
              name="first_name"
              className="w-[540px] max-md:w-full"
              type="text"
              defaultValue={me.first_name}
              required
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="last_name">نام‌خانوادگی*</label>
            <input
              name="last_name"
              defaultValue={me.last_name}
              className="w-[540px] max-md:w-full"
              type="text"
              required
            />
          </div>
        </div>
        <div className="flex justify-around w-full gap-10 max-md:gap-6 max-md:flex-col">
          <div className="flex flex-col w-[540px] max-md:w-full ">
            <label>تاریخ تولد* مثال ( ۱۳۹۹/۰۳/۰۴ )</label>
            <div className="flex gap-6 w-[540px] max-md:w-full max-md:gap-1">
              <input
                name="birth_day"
                defaultValue={me.birth_day}
                type="number"
                placeholder="روز"
                required
              />
              <input
                name="birth_month"
                defaultValue={me.birth_month}
                type="number"
                placeholder="ماه"
                required
              />
              <input
                name="birth_year"
                defaultValue={me.birth_year}
                type="number"
                placeholder="سال"
                required
              />
            </div>
          </div>
          <div className="flex justify-between w-[540px] max-md:w-full max-md:flex-col gap-y-6">
            <div className="flex flex-col w-[256px] max-md:w-full">
              <label htmlFor="province">استان*</label>
              <input
                defaultValue={me.province}
                type="text"
                name="province"
                required
              />
            </div>
            <div className="flex flex-col w-[256px] max-md:w-full">
              <label htmlFor="city">شهر*</label>
              <input defaultValue={me.city} type="text" name="city" required />
            </div>
          </div>
        </div>
        <div className="flex justify-around w-full gap-10 max-md:gap-6 max-md:flex-col">
          <div className="flex flex-col">
            <label htmlFor="mobile2">شماره موبایل*</label>
            <input
              className="w-[540px] max-md:w-full"
              type="number"
              name="mobile2"
              defaultValue={me.mobile2}
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="parent_mobile_number">
              شماره تماس پدر یا مادر*
            </label>
            <input
              className="w-[540px] max-md:w-full"
              type="number"
              name="parent_mobile_number"
              defaultValue={me.parent_mobile_number}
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
            <input
              className="w-full"
              type="email"
              name="email"
              defaultValue={me.email}
            />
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
              <input
                name="previous_konkur_year"
                className="w-[400px] max-md:w-full"
                type="text"
                defaultValue={me.previous_konkur_year}
              />
            </div>
            <div className="flex flex-col">
              <label>رشته متوسطه دوم*</label>
              <input
                name="high_school_major"
                className="w-[256px] max-md:w-full"
                type="text"
                required
                defaultValue={me.high_school_major}
              />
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
            <input
              name="quota_type"
              className="w-[680px] max-md:w-full"
              type="text"
              defaultValue={me.quota_type}
            />
          </div>
        </div>
        <div className="flex flex-col  w-[1120px] max-md:w-full ">
          <label>رشته مورد هدف ( مثال طراحی صحنه )</label>
          <input
            name="target_major"
            className=" w-[1120px] max-md:w-full "
            type="text"
            defaultValue={me.target_major}
          />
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
