import "../CSS/Banner.css"
import Typewriter from 'typewriter-effect';

const Education = () => {
    return (
        <div className='bg-black py-32' id="education">
            <h1 className='text-7xl mb-20 font-josefin text-white text-center  font-bold'>
            <span><Typewriter
                            options={{
                                strings: ['Education'],
                                autoStart: true,
                                loop: true,
                            }}
                        /></span>
            </h1>
            <div>
                <ul className="timeline timeline-snap-icon max-md:timeline-compact timeline-vertical">
                    <li>
                        <div className="timeline-middle">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" /></svg>
                        </div>
                        <div className="timeline-start md:text-end mb-10">
                            <time className="font-mono italic">2020</time>
                            <h1 className="text-3xl uppercase font-josefin font-bold text-[#eccc68]">bachelor degree</h1>
                            <p>Started Hon's at</p>
                            <p>Sylhet Engineering College</p>
                            <p>Sylhet</p>
                        </div>
                        <hr />
                    </li>
                    <li>
                        <hr />
                        <div className="timeline-middle">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" /></svg>
                        </div>
                        <div className="timeline-end mb-10">
                        <time className="font-mono italic">2022</time>
                            <h1 className="text-3xl uppercase font-josefin font-bold text-[#eccc68]">Mobile Game and <br /> Application Course</h1>
                            <p>Completed a mobile application course</p>
                            <p>under ICT DIVISION</p>
                        </div>
                        <hr />
                    </li>
                    <li>
                        <hr />
                        <div className="timeline-middle">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" /></svg>
                        </div>
                        <div className="timeline-start md:text-end mb-10">
                        <time className="font-mono italic">2023</time>
                            <h1 className="text-3xl uppercase font-josefin font-bold text-[#eccc68]">Complete Web <br /> Development Course</h1>
                            <p>Have completed a complete web development course under</p>
                            <p>Programming-hero</p>
                            <p></p>
                        </div>
                        <hr />
                    </li>
                    <li>
                        <hr />
                        <div className="timeline-middle">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" /></svg>
                        </div>
                        <div className="timeline-end mb-10">
                        <time className="font-mono italic">2024</time>
                            <h1 className="text-3xl uppercase font-josefin font-bold text-[#eccc68]">Still Learning</h1>
                            <p>Exploring JavaScript and React JS</p>
                            <p>Leaning different types of animations</p>
                            <p></p>
                        </div>
                        <hr />
                    </li>
                </ul>
            </div>
        </div>
    );
};

export default Education;