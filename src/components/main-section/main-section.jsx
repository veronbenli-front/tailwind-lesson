import React from 'react'
import mainImg from '../../images/image-hero-desktop.png'
import mainImgMobile from '../../images/image-hero-mobile.png'
import databiz from '../../images/client-databiz.svg'
import audiophile from '../../images/client-audiophile.svg'
import meet from '../../images/client-meet.svg'
import maker from '../../images/client-maker.svg'
import Button from '../button'

const MainSection = () => {
    return (
        <section className='w-full flex flex-col xl:flex-row mt-6 h-screen justify-between'>
            <div className='relative order-2 xl:order-1 text-center xl:text-left xl:w-2/4  mt-6 xl:mt-60'>
                <h1 className='text-3xl xl:text-8xl font-black xl:whitespace-pre-line'>
                    Make <br /> remote work
                </h1>
                <p className='text-medium-gray my-12 text-lg whitespace-pre-line'>
                    Get your team in the same spot, no matter their location.<br /> Talk, collaborate, and ship faster than ever.
                </p>
                <Button isFilled={true}>Learn more</Button>
                <div className="flex justify-around xl:absolute bottom-0 left-0 w-full mt-20">
                    <img src={databiz} alt="databiz" />
                    <img src={audiophile} alt="audiophile" />
                    <img src={meet} alt="meet" />
                    <img src={maker} alt="maker" />
                </div>
            </div>
            <div className="hidden xl:flex order-2 w-2/4 mt-20 ">
                <img src={mainImg} alt="main" />
            </div>
            <div className="flex order-1 justify-center my-8 xl:hidden ">
                <img src={mainImgMobile} alt="main" />
            </div>
        </section>
    )
}

export default MainSection