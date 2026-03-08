import '../CSS/aspiration.css'


const Aspiration = () => {
    return (
        <div className="py-32 aspiration bg-fixed w-full h-full flex justify-center items-center">
           
            <div className="w-3/5 h-96 relative border-8 border-yellow-600 rounded-lg flex justify-center items-center" data-aos="">
                <div className='w-[550px] space-y-4 text-white'>
                    <h2 className='text-[75px] uppercase mb-10  ' data-aos="fade-down">Aspirations</h2>
                    <p className='text-justify text-xl'>I am a junior frontend web developer with a vision. In the next five years, I aspire to evolve into a successful <span className='text-yellow-500'>full-stack web developer</span> , mastering the art of both frontend and backend technologies.</p>
                </div>
            </div>
        </div>
    );
};

export default Aspiration;