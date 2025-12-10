import github from '../assets/github.svg'
import linkedin from '../assets/linkedin.svg'
import x from '../assets/x.png'

function SocialMedia() {
    return(
        <section className="SocialMedia">
            <div> 
                <a href="https://www.linkedin.com/in/prasoon-mishra-04409b32b/" target='_blank'>
                <img className="linkedin" src={linkedin} alt="LinkedIn Icon"/>
                </a>
            </div>
            <div>
                <a href="https://github.com/prasoon-21" target='_blank'>
                <img className="github" src={github} alt="GitHub Icon" />
                </a>
            </div>
            <div>
                <a href="https://x.com/PrasoonMishra47" target='_blank'>
                    <img className="xIcon" src={x} alt="X Icon" />
                </a>
            </div>
        </section>
    );
}

export default SocialMedia;