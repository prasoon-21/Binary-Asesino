import setting from '../assets/setting.svg'
function Setting() {
    return(
        <section>
            <div className="setting">
                <button>
                <img className="settingIcon" src={setting} alt='Setting Logo'/>
                </button>
                
            </div>
        </section>
    );
}

export default Setting;