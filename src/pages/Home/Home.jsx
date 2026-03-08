
import Footer from "../shared/Footer";
import Navbar from "../shared/Navbar";
import AboutMe from "./AboutMe";
import Aspiration from "./Aspiration";
import Banner from "./Banner";
import Education from "./Education";
import Skills from "./Skills";

const Home = () => {
    return (
        <div>
            <Navbar></Navbar>
            <Banner></Banner>
            <AboutMe></AboutMe>
            <Education></Education>
            <Skills></Skills>
            
            <Aspiration></Aspiration>
           
            <Footer></Footer>
        </div>
    );
};

export default Home;