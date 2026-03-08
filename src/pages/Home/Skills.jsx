import '../CSS/Banner.css'
import Marquee from "react-fast-marquee";
import mongodb from '../../assets/images/skill/mongodb.png'
import tailwind from '../../assets/images/skill/tailwind.png'
import html from '../../assets/images/skill/html.png'
import js from '../../assets/images/skill/js.png'
import react from '../../assets/images/skill/react.png'
import nodejs from '../../assets/images/skill/nodejs.png'
import firebase from '../../assets/images/skill/f.png'


const Skills = () => {
    return (
        <div className='bg-black py-40' id='skill'>
             <div className='max-w-6xl  mx-auto border-x-4 border-yellow-300 px-20'>
           <div>
             <div>
                <h1 className="text-xl">What I Do</h1>
                <h2 className='text-[65px] text-white font-bold uppercase mb-10 ' data-aos="fade-down"> SKILLS</h2>
            </div>
            <Marquee pauseOnHover className='gap-5'>
            <div>
                    <div className="card rounded-none mr-5 card-compact w-72 bg-gray-600 shadow-xl ">
                        <figure><img className='w-40' src={html} alt="Shoes" /></figure>
                        <div className="card-body">
                            <h2 className="text-2xl text-white text-center">HTML</h2>
                            
                        </div>
                    </div>
                </div>
                <div>
                    <div className="card card-compact rounded-none mr-5 w-72 bg-gray-600 shadow-xl">
                        <figure><img className='w-40' src={tailwind} alt="Shoes" /></figure>
                        <div className="card-body">
                            <h2 className="text-2xl text-white text-center">Tailwind CSS</h2>
                            
                        </div>
                    </div>
                </div>
                <div>
                    <div className="card card-compact rounded-none mr-5 w-72 bg-gray-600 shadow-xl">
                        <figure><img className='w-40' src={js} alt="Shoes" /></figure>
                        <div className="card-body">
                            <h2 className="text-2xl text-white text-center">JavaScript</h2>
                            
                        </div>
                    </div>
                </div>
                <div>
                    <div className="card card-compact rounded-none mr-5 w-72 bg-gray-600 shadow-xl">
                        <figure><img className='w-40' src={react} alt="Shoes" /></figure>
                        <div className="card-body">
                            <h2 className="text-2xl text-white text-center">React JS</h2>
                            
                        </div>
                    </div>
                </div>
                <div>
                    <div className="card card-compact rounded-none mr-5 w-72 bg-gray-600 shadow-xl">
                        <figure><img className='w-40' src={nodejs} alt="Shoes" /></figure>
                        <div className="card-body">
                            <h2 className="text-2xl text-white text-center">Node JS</h2>
                            
                        </div>
                    </div>
                </div>
                <div>
                    <div className="card card-compact rounded-none mr-5 w-72 bg-gray-600 shadow-xl">
                        <figure><img className='w-40' src={mongodb} alt="Shoes" /></figure>
                        <div className="card-body">
                            <h2 className="text-2xl text-white text-center">MongoDB</h2>
                            
                        </div>
                    </div>
                </div>
                <div>
                    <div className="card card-compact rounded-none mr-5 w-72 bg-gray-600 shadow-xl">
                        <figure><img className='w-40' src={firebase} alt="Shoes" /></figure>
                        <div className="card-body">
                            <h2 className="text-2xl text-white text-center">Firebase</h2>
                            
                        </div>
                    </div>
                </div>
               

            </Marquee>
           </div>
        </div>
        </div>
       
    );
};

export default Skills;