import bannerImg from '../../assets/images/b3.jpg';
import Aos from 'aos'
import 'aos/dist/aos.css'
import { useEffect } from 'react';
import "../CSS/Banner.css"
import Typewriter from 'typewriter-effect';


const Banner = () => {
    useEffect(() => {
        Aos.init();
    }, [])


    return (
        <div className='font-josefin' id='banner'>
            <div className=" relative w-full ">
                <img src={bannerImg} className="w-full h-[800px]" />
                <div className="absolute flex items-center  gap-5 top-0  left-0 h-full bottom-10 bg-gradient-to-r from-[#151515] to-[rgba(21,21,21,0)]
                ">
                    <div className='text-white space-y-5  pl-32 pb-10'>
                        <p className='text-2xl pl-1' data-aos="fade-up">Hello, my name is</p>

                        {/* <h2 className='text-7xl font-bold '>Taa<span className='text-[#eccc68]'>hia</span> <span>Tah<span className='text-[#eccc68]'>sin</span></span></h2> */}
                        <h2 className='text-7xl font-bold banner-text'><span><Typewriter
                            options={{
                                strings: ['Taahia Tahsin'],
                                autoStart: true,
                                loop: true,
                            }}
                        /></span></h2>
                        <p className='text-2xl pl-1 '>I'm a <span className='text-[#eccc68]'>Front-End</span>  Web Developer</p>

                        <div className='flex gap-7'>
                            <a href="https://drive.google.com/file/d/1Ohz5zIy2mB-LegrNjyNI-zkrRg5FwD3U/view?usp=sharing" download>
                                 <button className="btn btn-outline   hover:bg-[#eccc68]">Download CV</button>
                            </a>

                           
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Banner;