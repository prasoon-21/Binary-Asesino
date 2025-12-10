import chatbot from '../assets/chat1.svg';
function Chatbot() {
    return (
        <section>
            <div className="chatbot">
                <img className="chatbot-icon" src={chatbot} alt="Chatbot Icon" />
            </div>
        </section>
    );
}

export default Chatbot;