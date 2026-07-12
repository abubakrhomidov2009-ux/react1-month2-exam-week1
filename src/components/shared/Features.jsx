import React from "react";
import image from "../../assets/icons/Vector.png";

const categories = [
  "Online Banking",
  "Financial Tools",
  "Customer Support",
];

const features = [
  {
    title: "24/7 Account Access",
    desc: "Enjoy the convenience of accessing your accounts anytime, anywhere through our secure online banking platform. Check balances, transfer funds, and pay bills with ease.",
  },
  {
    title: "Mobile Banking App",
    desc: "Stay connected to your finances on the go with our user-friendly mobile banking app. Easily manage your accounts, deposit checks, and make payments from your smartphone or tablet.",
  },
  {
    title: "Secure Transactions",
    desc: "Rest assured knowing that your transactions are protected by industry-leading security measures. We employ encryption and multi-factor authentication to safeguard your financial information.",
  },
  {
    title: "Bill Pay and Transfers",
    desc: "Save time and avoid late fees with our convenient bill pay service. Set up recurring payments or make one-time transfers between your accounts with just a few clicks.",
  },
];

export const Features = () => {
  return (
    <section className="bg-[#1A1A1A] text-white py-5 px-5">
      <div className="max-w-7xl mx-auto">

        <div className="mb-12 lg:text-start text-center">
          <h2 className="text-4xl font-semibold">
            Our <span className="text-[#CAFF33]">Features</span>
          </h2>

          <p className="text-[#B3B3B3] max-w-4xl mt-4 leading-7">
            Experience a host of powerful features at YourBank, including
            seamless online banking, secure transactions, and personalized
            financial insights, all designed to enhance your banking
            experience.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">

          <div className="bg-[#202020] rounded-2xl p-6 lg:h-65 lg:w-62.5 w-full">

            <div className="flex lg:flex-col  gap-4 overflow-x-auto lg:overflow-visible">

              {categories.map((item, index) => (
                <button
                  key={index}
                  className={`min-w-max px-7 py-4 rounded-full border transition-all duration-300 ${
                    index === 0
                      ? "bg-[#1A1A1A] text-[#CAFF33] border-[#2A2A2A]"
                      : "bg-transparent border-[#2A2A2A] text-white"
                  }`}
                >
                  {item}
                </button>
              ))}

            </div>
          </div>

          <div className="flex flex-wrap gap-6 flex-1">

            {features.map((item, index) => (
              <div
                key={index}
                className="bg-[#1C1C1C] border border-[#2A2A2A] rounded-2xl p-8
                w-full lg:w-[calc(50%-12px)]"
              >
                <div className="flex justify-between items-start mb-8">

                  <h3 className="text-2xl font-medium">
                    {item.title}
                  </h3>

                  <img
                    src={image}
                    alt=""
                    className="w-6 h-6 object-contain"
                  />

                </div>

                <p className="text-[#B3B3B3] leading-8 text-base">
                  {item.desc}
                </p>
              </div>
            ))}

          </div>
        </div>

      </div>
    </section>
  );
};