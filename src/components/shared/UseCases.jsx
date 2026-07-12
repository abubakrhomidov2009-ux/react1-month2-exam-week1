import React from "react";
import icon1 from "../../assets/icons/Icon Container (3).png";
import icon2 from "../../assets/icons/Icon Container (4).png";
import icon3 from "../../assets/icons/Icon Container (5).png";
import icon4 from "../../assets/icons/Icon Container (6).png";

const cards = [
  {
    title: "Managing Personal\nFinances",
    icon: icon1,
  },
  {
    title: "Saving for the Future",
    icon: icon2,
  },
  {
    title: "Homeownership",
    icon: icon3,
  },
  {
    title: "Education Funding",
    icon: icon4,
  },
];

const stats = [
  {
    value: "78%",
    text: "Secure Retirement\nPlanning",
  },
  {
    value: "63%",
    text: "Manageable Debt\nConsolidation",
  },
  {
    value: "91%",
    text: "Reducing financial\nburdens",
  },
];

export const UseCases = () => {
  return (
    <section className="w-full py-20">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-14 px-6 lg:flex-row">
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
            For Individuals
          </h2>

          <p className="mx-auto mb-10 max-w-md text-xs leading-6 text-gray-400 lg:mx-0 lg:mb-12 lg:max-w-none lg:text-sm lg:leading-7">
            For individuals, our mortgage services pave the way to
            homeownership, and our flexible personal loans provide vital support
            during various life milestones. We also prioritize retirement
            planning, ensuring a financially secure future for our customers.
          </p>

          <div className="mb-10 flex flex-col items-center gap-8 lg:mb-12 lg:flex-row lg:flex-wrap lg:items-start lg:gap-12">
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