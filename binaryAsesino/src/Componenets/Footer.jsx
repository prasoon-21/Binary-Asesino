import emailIcon from '../assets/email2.svg';

function Footer(){
    return(
        <footer className='footer'>
            <p>© 2025 Binary Asesino. All rights reserved.</p>
            <div className='email-container'>
            <img className='email' src={emailIcon} alt="Email-logo" />
            <span className="email-text">binaryasesino@gmail.com</span>
            </div>
        </footer>
    );
}

export default Footer;