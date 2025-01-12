import { getPayments } from "@/services/payment";
import { cookies } from "next/headers";

function getColor(status: string) {
  if (status === "Success") return "bg-green-200";
  if (status === "Pending") return "bg-blue-200";
  if (status === "Failed") return "bg-red-200";
}
async function Payments() {
  const token = cookies().get("token");
  if (token) {
    const { data } = await getPayments(token.value);
    console.log("payment data", data);
    return (
      <div>
        {data.map(
          (item: {
            id: string;
            price: string;
            class_title: string;
            spotplayer_liscense: string;
            status: string;
            createdAt: string;
          }) => {
            return (
              <div
                className={
                  `border m-2 rounded p-2 w-[800px] ` + getColor(item.status)
                }
                key={item.id}
              >
                <p>عنوان دوره: {item.class_title}</p>
                <p>قیمت:{item.price}</p>
                <p>وضعیت:{item.status}</p>
                <p>تاریخ:{item.createdAt}</p>
                {item.spotplayer_liscense && (
                  <div>
                    کلید اسپات پلیر
                    <textarea
                      rows={3}
                      className="w-full p-2 m-2 bg-green-400 rounded"
                      value={item.spotplayer_liscense}
                    ></textarea>
                  </div>
                )}
              </div>
            );
          }
        )}
      </div>
    );
  }
  return <div>payments</div>;
}

export default Payments;
