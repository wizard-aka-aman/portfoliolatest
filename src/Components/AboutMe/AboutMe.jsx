import myImage from "../../assets/images/image.jpg"
import "./AboutMe.css"

function AboutMe() {
    const d = new Date 
    let years = d.getFullYear() - 2024
  return (
    <section className="about">
        <div className="about-me-inner">
            <h1 id="about">ABOUT ME</h1>

            <div className="about-me-container">
                <img className="w-10" src={myImage} alt="an image of Aman Verma" />

                <div className="about-me-text-content">
                    <p>
                      Hi, I’m Aman Shyam Verma 👋 <br></br>
I’m a passionate Full-Stack Developer, currently working with Angular, ASP.NET Core, and SQL Server.
I love building real-time, scalable web applications, and have hands-on experience with SignalR, Docker, Redis, and Cloudinary integrations. <br /> <br />

Some of the key projects I’ve built include: <br />

🎨 Skribbl Clone – A real-time multiplayer drawing & guessing game using SignalR and WebSockets<br /><br />

💸 Splitwise Clone – A group expense manager with real-time chat and smart group calculations<br /><br />

📸 Instagram Clone – Includes stories, real-time chat, and post interactions with a responsive UI<br /><br />

🏢 Smart Society Management System – A complete society solution with notices, billing, complaints, and advanced PWA features<br /><br />
                    </p>

                    <a href="mailto:verma.aman99280@gmail.com" target="_blank"><button>Send me a message</button></a>
                </div>
            </div>
        </div>
    </section>
  )
}

export default AboutMe