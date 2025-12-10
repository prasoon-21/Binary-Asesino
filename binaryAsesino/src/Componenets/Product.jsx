import pdf from '../assets/pdf.svg'
import server from '../assets/server.svg'
import resume from '../assets/resume.svg'
import job from '../assets/job.svg'

function Product(){
    return(
        <section className="products">
            <div className='job-internshipfinder'>
                <img className='job' src={job} alt="Job and Internship Finder Icon" />
            </div>
            <div className='mcpserver'>
                <img className='servers' src={server} alt="MCP Server Icon" />
            </div>
            <div className='pdfeditor'>
                <img className='pdf' src={pdf} alt="PDF Editor Icon" />  
            </div>
            <div className='resumebuilder'>
                <img className='resume' src={resume} alt="Resume Builder Icon" />
            </div>
            
        </section>
    );
}

export default Product;