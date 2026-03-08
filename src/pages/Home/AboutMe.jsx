import aboutImg from '../../assets/images/a2.jpg'

const AboutMe = () => {
    return (
        <div className='font-josefin '>
            <section className="about bg-[#191919] px-[100px] py-32">
                <div className="main flex w-[1130px] max-w-5xl mx-auto justify-between items-center">
                    <div>
                    <div className="w-96 h-96 relative border-8 border-yellow-600">
                         <img className='absolute right-10 top-10 rounded-lg w-96 h-96' src={aboutImg} alt="laptop"/>
                    </div>
                        
                    </div>
                   
                        <div className="about-text text-white w-[550px] space-y-4">
                            <h2 className='text-[75px] uppercase mb-5'>About Me</h2>
                            <h5 className='tracking-widest text-[20px] mb-6 uppercase'>Developer <span className='text-[#eccc68]'>& Designer</span></h5>
                            <p className='text-[#f7f1e3] leading-7 text-[18px]'>I'm a Front-End Web Developer and Designer. I have learned HTML, Javascript, Tailwind CSS, React JS. I can make website more and more attractive and interactive to user.</p>
                            <h1 className='text-[20px]'><span className='font-semibold text-[#eccc68]'>NAME: </span>Taahia Tahsin</h1>
                            <h1 className='text-[20px]'><span className='text-[#eccc68]  font-semibold'>DATE OF BIRTH: </span>26-May-2001</h1>
                            <h1 className='text-[20px]'><span className='text-[#eccc68]   font-semibold'>NATIONALITY: </span>Bangadeshi</h1>
                            <h1 className='text-[20px]'><span className='font-semibold text-[#eccc68]'>ADDRESS: </span>Subidbazar, Sylhet</h1>
                            <h1 className='text-[20px]'><span className='font-semibold text-[#eccc68]'>E-MAIL: </span>taahiatahsin@gmail.com</h1>
                        </div>
                </div>

            </section>
        </div>
    );
};

export default AboutMe;