import clsx from "clsx";
import Link from "next/link";
import Image from "next/image";
export default function InfoBox({
  title,
  desc,
  imgsrc,
  bgColor,
  PictureLeft,
  hasButtons,
  primaryButton,
  secondaryButton,
}: {
  title: any;
  desc: any;
  imgsrc: string;
  bgColor: string;
  PictureLeft: boolean; //if PictureLeft => picture on Left.
  hasButtons: boolean; //Only use hasButtons if you are going to provide primaryButton AND secondaryButton's Datas.
  primaryButton: any;
  secondaryButton: any;
}) {
  return (
    <div
      className={clsx(
        `w-full rounded-2xl flex px-10 py-20 max-w-screen-xl mb-12 ${bgColor} items-center`,
        { "flex-row-reverse": PictureLeft }
      )}
    >
      <div className="flex flex-col text-right justify-around mx-10 min-h-[550px]">
        <div>
          <div className="text-[60px] font-[600]">{title}</div>
          <div className="text-[30px] mt-5 font-[400] w-[605px]">{desc}</div>
        </div>
        {hasButtons == true ? (
          <div className="flex text-[30px] gap-5 font-[600] mt-10">
            {primaryButton != null ? (
              <Link
                className="bg-thispurple px-6 rounded-2xl min-w-[320px] text-thispink h-[80px] flex justify-center items-center"
                href={primaryButton.link}
              >
                {primaryButton.name}
              </Link>
            ) : null}
            {secondaryButton != null ? (
              <Link
                className="border-2 px-6 border-thispurple rounded-2xl min-w-[210px] h-[80px] flex  justify-center items-center "
                href={secondaryButton.link}
              >
                {secondaryButton.name}
              </Link>
            ) : null}
          </div>
        ) : null}
      </div>
      <Image
        className={clsx("-ml-20", { "-mr-32 ml-0": PictureLeft })}
        src={imgsrc}
        height={460}
        width={580}
        alt=""
      />
    </div>
  );
}
