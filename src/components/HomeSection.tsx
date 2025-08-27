import { useState } from "react";

const HomeSection = () => {
  const [transform, setTransform] = useState<boolean>(false);

  return (
    <div
      className={`absolute top-0 left-0 sm:h-screen bg-linear-to-r from-[#EFEFBB] to-[#D4D3DD] z-10 transition-all duration-150 ease-linear flex justify-center 
        ${
          transform
            ? "sm:w-40 h-fit w-full items-end"
            : "w-full items-center h-screen"
        } p-2`}
    >
      <h1
        className={`absolute top-4 left-4 logo ${transform && "max-sm:hidden"}`}
      >
        FormatJ
      </h1>

      <div
        className={`flex items-center justify-center sm:h-96 flex-col gap-6 text-center sm:w-3/5 w-fit`}
      >
        {!transform ? (
          <div className="space-y-1.5">
            <h1 className="md:text-3xl text-2xl font-semibold">
              Beautify, Validate & Download Your JSON Instantly
            </h1>
            <h3 className="md:text-xl text-lg">
              Paste your messy JSON below, validate and format it beautifully,
              and download it as a PDF with a single click.
            </h3>
          </div>
        ) : (
          <div className="h-60 max-sm:hidden"></div>
        )}

        <button
          onClick={() => setTransform(!transform)}
          className={`px-4 py-2 rounded shadow gradient-btn text-zinc-50 text-nowrap 
          `}
        >
          Toggle Format
        </button>

        {!transform && (
          <i>
            Messy JSON? No worries! Paste it, beautify it, validate it, and grab
            a neat PDF instantly.
          </i>
        )}
      </div>
    </div>
  );
};

export default HomeSection;
