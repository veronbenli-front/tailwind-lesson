import React from 'react'
import mainImg from '../../images/image-hero-desktop.png'
import databiz from '../../images/client-databiz.svg'
import audiophile from '../../images/client-audiophile.svg'
import meet from '../../images/client-meet.svg'
import maker from '../../images/client-maker.svg'
import Button from '../button'

const MainSection = () => {
    return (
        <section className='w-full flex mt-6 h-screen justify-between'>
            <div className='relative w-2/4 text-left mt-12'>
                <h1 className='text-8xl font-black mt-60 whitespace-pre-line'>
                    Make <br /> remote work
                </h1>
                <p className='text-medium-gray my-12 text-lg whitespace-pre-line'>
                    Get your team in the same spot, no matter their location. Talk, collaborate, and ship faster than ever.
                </p>
                <Button isFilled={true}>Learn more</Button>
                <div className="flex justify-around absolute bottom-0 left-0 w-full">
                    <img src={databiz} alt="databiz" />
                    <img src={audiophile} alt="audiophile" />
                    <img src={meet} alt="meet" />
                    <img src={maker} alt="maker" />
                </div>
            </div>
            <div className="flex w-2/4 mt-20 ">
                <img src={mainImg} alt="main" />
            </div>
        </section>
    )
}

export default MainSection