import React from "react";

const faqs = [
    {
        title: "How do I open an account with YourBank?",
        desc: "Opening an account with YourBank is easy. Simply visit our website and click on the 'Open an Account' button. Follow the prompts, provide the required information, and complete the application process. If you have any questions or need assistance, our customer support team is available to help.",
    },
    {
        title: "What documents do I need to provide to apply for a loan?",
        desc: "The documents required for a loan application may vary depending on the type of loan you are applying for. Generally, you will need to provide identification documents (such as a passport or driver's license), proof of income (such as pay stubs or tax returns), and information about the collateral (if applicable). Our loan officers will guide you through the specific requirements during the application process.",
    },
    {
        title: "How can I access my accounts online?",
        desc: "Accessing your accounts online is simple and secure. Visit our website and click on the 'Login' button. Enter your username and password to access your accounts. If you haven't registered for online banking, click on the 'Enroll Now' button and follow the registration process. If you need assistance, our customer support team is available to guide you.",
    },
    {
        title: "Are my transactions and personal information secure?",
        desc: "At YourBank, we prioritize the security of your transactions and personal information. We employ industry-leading encryption and multi-factor authentication to ensure that your data is protected. Additionally, we regularly update our security measures to stay ahead of emerging threats. You can bank with confidence knowing that we have robust security systems in place.",
    },
];

export const Questions = () => {
    return (
        <section className="bg-[#1A1A1A] py-20 px-5">
            <div className="max-w-7xl mx-auto">

                <div className="mb-14 lg:text-start text-center">
                    <h2 className="text-3xl md:text-5xl font-semibold text-white">
                        <span className="text-[#CAFF33]">Frequently</span> Asked Questions
                    </h2>

                    <p className="text-[#B3B3B3] mt-4 max-w-2xl text-sm md:text-base leading-7">
                        Still you have any questions? Contact our Team via
                        support@yourbank.com
                    </p>
                </div>

                <div className="flex flex-wrap gap-6">

                    {faqs.map((item, index) => (
                        <div
                            key={index}
                            className="w-full lg:w-[calc(50%-12px)] bg-[#1C1C1C] border border-[#262626] rounded-2xl p-8 ">
                            <h3 className="text-white text-xl font-medium leading-8">
                                {item.title}
                            </h3>

                            <div className="w-full h-px bg-[#262626] my-7"></div>

                            <p className="text-[#B3B3B3] text-[15px] leading-8">
                                {item.desc}
                            </p>
                        </div>
                    ))}

                </div>

                <div className="flex justify-center mt-12">
                    <button
                        className=" bg-[#1C1C1C] border border-[#262626] text-white rounded-full px-8 py-4 text-sm">
                        Load All FAQs
                        <span className="ml-2">⌄</span>
                    </button>
                </div>

            </div>
        </section>
    );
};