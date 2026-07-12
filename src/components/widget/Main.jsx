import React from 'react'
import check from "../../assets/icons/Icon.png"
import image1 from "../../assets/images/Container.png"
import { OurProducts } from '../shared/OurProducts'
import { UseCases } from '../shared/UseCases'
import { UseCases1 } from '../shared/UseCases1'
import { Features } from '../shared/Features'
import { Questions } from '../shared/Questions'
import Testimonials from '../shared/Testimonials'

export const Main = () => {
    return (
        <>
            <section className='max-w-360 m-auto mt-10 lg:mt-10 mb-10 flex lg:flex-row flex-col lg:px-0 px-4 justify-between items-center'>
                <div className='lg:w-[50%] w-[95%] flex flex-col lg:text-start gap-4 items-start text-center'>
                    <div className='bg-[#262626] flex items-center gap-3 w-fit py-2 px-5 rounded-2xl'>
                        <img src={check} alt="" />
                        <p>No LLC Required, No Credit Check.</p>
                    </div>
                    <h1 className='lg:text-5xl text-3xl'>Welcome to YourBank Empowering Your <span className='text-[#CAFF33]'>Financial Journey</span> </h1>

                    <p className='text-[#E4E4E7] lg:w-[80%]'>At YourBank, our mission is to provide comprehensive banking solutions that empower individuals and businesses to achieve their financial goals. We are committed to delivering personalized and innovative services that prioritize our customers' needs.</p>

                    <button className='bg-[#CAFF33] text-[black] py-2 px-4 rounded-3xl lg:m-0 m-auto'>Open Account</button>
                </div>
                <img src={image1} alt="" />
            </section>

            <section className='max-w-360 m-auto mt-10 lg:mt-20 mb-20'>
                <div className='flex lg:flex-row flex-col mb-10  justify-between items-center lg:items-end'>
                    <div className='lg:w-fit w-[95%] lg:m-0 m-auto lg:text-start text-center'>
                        <h1 className='text-4xl lg:text-5xl'>Our <span className='text-[#CAFF33]'>Products</span> </h1>
                        <p className='lg:w-200'>Discover a range of comprehensive and customizable banking products at YourBank, designed to suit your unique financial needs and aspirations</p>
                    </div>

                    <div className='flex items-center gap-3 bg-[#1C1C1C] py-2 px-5 w-fit rounded-2xl'>
                        <button className='bg-[#CAFF33] text-[black] py-2 px-5 rounded-2xl'>For Individuals</button>
                        <button>For Businesses</button>
                    </div>
                </div>

                <OurProducts />
            </section>

            <section className='max-w-360 m-auto  lg:py-20'>
                <div className='lg:w-fit w-[95%] lg:m-0 m-auto lg:text-start text-center'>
                    <h1 className='text-4xl lg:text-5xl'>Our <span className='text-[#CAFF33]'>Use Cases</span> </h1>
                    <p className=''>At YourBank, we cater to the diverse needs of individuals and businesses alike, offering a wide range of financial solutions</p>
                </div>

                <UseCases />
                <UseCases1 />
            </section>

            <section className='max-w-360 m-auto'>
                <Features />
            </section>

            <section className='max-w-360 m-auto'>
                <Questions />
            </section>

            <section className='max-w-360 m-auto'>
                <Testimonials />
            </section>

            <section class="max-w-360 mx-auto px-4 py-8">
                <div class="relative bg-[#1A1A1A] rounded-2xl border border-neutral-800 p-8 md:p-14 overflow-hidden flex flex-col md:flex-row md:items-center md:justify-between gap-8">

                    <div class="absolute top-0 left-0 w-32 h-32 opacity-20 pointer-events-none bg-[radial-gradient(#CAFF33_1px,transparent_1px)] bg-size-[12px 12px]"></div>

                    <div class="max-w-4xl z-10">
                        <h2 class="text-2xl sm:text-3xl md:text-4xl font-semibold text-white tracking-tight leading-snug">
                            Start your financial journey with <span class="text-[#CAFF33]">YourBank today!</span>
                        </h2>
                        <p class="mt-3 md:mt-4 text-sm md:text-base text-neutral-400 font-light leading-relaxed">
                            Ready to take control of your finances? Join YourBank now, and let us help you achieve your financial goals with our tailored solutions and exceptional customer service.
                        </p>
                    </div>

                    <div class="shrink-0 z-10">
                        <button class="w-full md:w-auto bg-[#CAFF33] text-neutral-900 font-medium px-6 py-3.5 rounded-full text-sm sm:text-base transition-none">
                            Open Account
                        </button>
                    </div>

                </div>
            </section>
        </>
    )
}
