import { verify } from "@/services/callback";
import { cookies } from "next/headers";

async function callback({
  searchParams,
}: {
  searchParams: { Authority: string; Status: string };
}) {
  const { Authority, Status } = searchParams;
  const token = cookies().get("token");
  if (token) {
    const data = await verify(Authority, token.value);
    if (data) {
      console.log("data is", data);
    }
    if (Status === "NOK") {
      return (
        <div>
          پرداخت ناموفق بود
          <div>شماره پیگیری: {Authority}</div>
        </div>
      );
    }
    return (
      <div>
        <h1>پرداخت با موفقیت انجام شد</h1>
        <div>کد اسپات پلیر</div>
        <div>{data.key}</div>
      </div>
    );
  }
}

export default callback;
