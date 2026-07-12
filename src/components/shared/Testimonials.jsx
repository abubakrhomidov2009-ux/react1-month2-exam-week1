import React from "react";

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: "Sara T",
      text: "YourBank has been my trusted financial partner for years. Their personalized service and innovative digital banking solutions have made managing my finances a breeze.",
    },
    {
      id: 2,
      name: "John D",
      text: "I recently started my own business, and YourBank has been instrumental in helping me set up my business accounts and secure the financing I needed.",
    },
    {
      id: 3,
      name: "Emily G",
      text: "I love the convenience of YourBank's mobile banking app. It allows me to stay on top of my finances and make transactions on the go.",
    },
  ];

  return (
    <>
      <section className="bg-[#191919] text-white py-12 px-5 md:px-[8%]">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div className="lg:text-start text-center">
            <h2 className="text-3xl md:text-4xl font-semibold mb-3">
              Our <span className="text-[#CAFF33]">Testimonials</span> 
            </h2>
            <p className="text-gray-400 text-sm md:text-base lg:w-[80%]">
              Discover how YourBank has transformed lives with innovative digital solutions and personalized customer service. See why our clients trust us for a secure and prosperous financial journey
            </p>
          </div>
          <div className="bg-[#1C1C1C] p-1 rounded-full flex border lg:m-0 m-auto border-[#262626]">
            <button className="bg-[#CAFF33] text-black px-4 py-2 rounded-full text-sm font-medium">
              Individuals
            </button>
            <button className="text-gray-400 px-4 py-2 rounded-full text-sm">
              Businesses
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((item) => (
            <div
              key={item.id}
              className="bg-[#1C1C1C] p-6 rounded-3xl border border-[#262626] flex flex-col items-center text-center"
            >
              <div className="text-[#CAFF33] text-2xl mb-4">❝</div>
              <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                {item.text}
              </p>
              <h4 className="text-[#CAFF33] font-semibold text-sm">
                {item.name}
              </h4>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}