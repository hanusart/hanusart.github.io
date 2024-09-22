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
        `w-full rounded-2xl flex px-10 max-md:px-7 py-14 max-w-screen-xl mb-12 ${bgColor} items-center max-md:py-0 max-md:pb-7 max-md:flex-col-reverse max-md:justify-center max-md:mb-20`,
        { "flex-row-reverse": PictureLeft }
      )}
    >
      <div className="flex flex-col text-right mx-10  max-md:text-center w-[655px] max-md:w-full max-md:mx-0">
        <div>
          <div className="text-[60px] font-[600] w-full max-md:text-[30px] ">
            {title}
          </div>
          <div className="text-[30px] mt-8 max-md:mt-5 font-[400] max-md:text-[18px]">
            {desc}
          </div>
        </div>
        {hasButtons == true ? (
          <div className="flex text-[30px] gap-x-5 gap-y-2 font-[600] mt-10 max-md:text-[20px] max-md:flex-col text-nowrap">
            {primaryButton != null ? (
              <Link
                className="bg-thispurple px-6 rounded-xl w-[320px] text-thispink h-[80px] flex justify-center items-center max-md:w-full max-md:h-fit py-4"
                href={primaryButton.link}
              >
                {primaryButton.name}
              </Link>
            ) : null}
            {secondaryButton != null ? (
              <Link
                className="border-2 px-6 border-thispurple rounded-xl w-[210px] h-[80px] flex  justify-center items-center max-md:w-full max-md:h-fit py-3"
                href={secondaryButton.link}
              >
                {secondaryButton.name}
              </Link>
            ) : null}
          </div>
        ) : null}
      </div>
      <div
        className={clsx("-ml-32 w-[580px] aspect-square relative max-md:m-0 max-md:w-[50dvw] max-md:-mt-[15dvw] max-md:mb-5", {
          "-mr-32 ml-0": PictureLeft,
        })}
      >
        <Image  priority={true} src={imgsrc} fill alt="" className="object-contain" />
      </div>
    </div>
  );
}
