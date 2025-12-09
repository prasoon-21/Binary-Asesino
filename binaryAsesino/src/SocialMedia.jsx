import github from './assets/github.svg'
import linkedin from './assets/linkedin.svg'
import x from './assets/x.png'

function SocialMedia() {
    return(
        <section className="SocialMedia">
            <div> 
                <img className="linkedin" src={linkedin} alt="LinkedIn Icon" />
            </div>
            <div>
                <img className="github" src={github} alt="GitHub Icon" />
            </div>
            <div>
                <img className="xIcon" src={x} alt="X Icon" />
            </div>
        </section>
    );
}

export default SocialMedia;