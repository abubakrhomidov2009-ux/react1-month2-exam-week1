import React from 'react'
import icon1 from "../../assets/icons/Icon Container.png"
import icon2 from "../../assets/icons/Icon Container (1).png"
import icon3 from "../../assets/icons/Icon Container (2).png"

const products = [
    {
        id: 1,
        img: icon1,
        title: "Checking Accounts",
        info: "Enjoy easy and convenient access to your funds with our range of checking account options. Benefit from features such as online and mobile banking, debit cards, and free ATM access."
    },
    {
        id: 2,
        img: icon2,
        title: "Savings Accounts",
        info: "Build your savings with our competitive interest rates and flexible savings account options. Whether you're saving for a specific goal or want to grow your wealth over time, we have the right account for you."
    },
    {
        id: 3,
        img: icon3,
        title: "Loans and Mortgages",
        info: "Realize your dreams with our flexible loan and mortgage options. From personal loans to home mortgages, our experienced loan officers are here to guide you through the application process and help you secure the funds you need."
    },
]

export const OurProducts = () => {
    return (
        <>
            <div className='flex lg:flex-row flex-col lg:m-0 m-auto lg:gap-0 gap-3 lg:w-fit w-[95%] justify-between mt-10'>
                {products.length > 0 ? products.map((el) => (
                    <div className='lg:w-[30%] text-center flex flex-col gap-3' key={el.id}>
                        <img className='m-auto' src={el.img} alt="" />

                        <h1 className='text-2xl'>{el.title}</h1>

                        <p>{el.info}</p>
                    </div>
                )) : "Not Found"}
            </div>
        </>
    )
}
