import React from "react";
import icon1 from "../../assets/icons/Icon Container (7).png"
import icon2 from "../../assets/icons/Icon Container (8).png"
import icon3 from "../../assets/icons/Icon Container (9).png"
import icon4 from "../../assets/icons/Icon Container (10).png"

const cards = [
  {
    title: "Startups and Entrepreneurs",
    icon: icon1,
  },
  {
    title: "Cash Flow Management",
    icon: icon2,
  },
  {
    title: "Business Expansion",
    icon: icon3,
  },
  {
    title: "Payment Solutions",
    icon: icon4,
  },
];

const stats = [
  {
    value: "65%",
    text: "Cash Flow Management",
  },
  {
    value: "70%",
    text: "Drive Business Expansion",
  },
  {
    value: "45%",
    text: "Streamline payroll processing",
  },
];

export const UseCases1 = () => {
  return (
    <section className="w-full py-20">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-14 px-6 lg:flex-row-reverse">
        <div className="relative w-full rounded-2xl bg-[#1B1B1B] p-5 lg:w-130 lg:p-8">
          <div className="absolute left-0 top-0 h-24 w-24 rounded-full bg-lime-400/10 blur-3xl"></div>

          <div className="flex flex-wrap justify-between gap-y-4 lg:grid lg:grid-cols-2 lg:gap-5">
            {cards.map((card, index) => (
              <div
                key={index}
                className="w-[48%] rounded-xl border border-white/5 bg-[#1F1F1F] p-4 lg:w-auto lg:p-7"
              >
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full  bg-lime-400/10 shadow-[0_0_20px_rgba(163,230,53,0.15)]">
                  <img
                    src={card.icon}
                    alt={card.title}
                    className="h-15 w-15 object-contain "
                  />
                </div>

                <h3 className="whitespace-pre-line text-center text-[11px] font-medium leading-5 text-white lg:text-sm lg:leading-6">
                  {card.title}
                </h3>
              </div>
            ))}
          </div>
        </div>

        <div className="w-full max-w-xl text-center lg:text-left">
          <h2 className="mb-4 text-2xl font-semibold text-white lg:mb-5 lg:text-3xl">
            For Business
          </h2>

          <p className="mx-auto mb-10 max-w-md text-xs leading-6 text-gray-400 lg:mx-0 lg:mb-12 lg:max-w-none lg:text-sm lg:leading-7">
             For businesses, we empower growth with working capital solutions that optimize cash flow, and our tailored financing options fuel business expansion. Whatever your financial aspirations, YourBank is committed to providing the right tools and support to achieve them
          </p>

          <div className="mb-10 flex flex-col items-center gap-8 lg:mb-12 lg:flex-row  lg:items-start lg:gap-12">
            {stats.map((item, index) => (
              <div key={index}>
                <h3 className="text-4xl font-bold text-lime-400 lg:text-5xl">
                  {item.value}
                </h3>

                <p className="mt-2 whitespace-pre-line text-xs leading-5 text-gray-400 lg:mt-3 lg:text-sm lg:leading-6">
                  {item.text}
                </p>
              </div>
            ))}
          </div>

          <button className="rounded-full border border-white/10 bg-[#202020] px-8 py-3 text-sm text-white transition hover:border-lime-400/30">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
};