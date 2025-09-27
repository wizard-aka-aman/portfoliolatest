import { useState } from "react"
import SingleProject from "../SingleProject/SingleProject"
import "./Projects.css"


import sms1 from "../../assets/images/sms1.png"
import sms2 from "../../assets/images/sms2.png"
import sms3 from "../../assets/images/sms3.png"
import sk1 from "../../assets/images/sk1.png"
import sw1 from "../../assets/images/sw1.png"
import sw2 from "../../assets/images/sw2.png"
import sw3 from "../../assets/images/sw3.png"
import sw4 from "../../assets/images/sw4.png"
import insta1 from "../../assets/images/insta1.png"
import insta2 from "../../assets/images/insta2.png"
import insta3 from "../../assets/images/insta3.png"
 

import arrow from "../../assets/icons/view-more-arrow.svg"


function Projects() {
  const [projects, setProjects] = useState([{
    name: "Society Management System",
    description: "A web-based solution to manage residential societies efficiently Includes notices, billing, complaints, and user roles with real-time updates using SignalR. Built with Angular, ASP.NET Core, SQL Server, Redis, and supports PWA features like offline access and push notifications.",
    stack: ["ASP.NET WEB API", "Angular", "SignalR", "Sql Server"],
    images: [sms1, sms2,sms3],
    links: ["https://wizardamansociety.netlify.app", "https://github.com/wizard-aka-aman/society_management_frontend"]
  },

  {
    name: "Splitwise",
    description: "A web application that simplifies expense tracking ,Realtime chat and with groups and bill splitting among groups of friends, roommates, or colleagues. Inspired by the popular Splitwise platform, this project helps users manage shared expenses seamlessly.",
    stack: ["ASP.NET WEB API", "Angular", "SignalR", "Sql Server"],
    images: [sw1,sw2,sw3,sw4],
    links: ["https://wizardamansplitwise.netlify.app/", "https://github.com/wizard-aka-aman/Splitwise_frontendUpdatedUI"]
  },
  {
    name: "Instagram",
    description: "A full-stack social media application that replicates the core features of Instagram, enabling users to connect, share, and engage with content in real time. This project demonstrates end-to-end development skills by implementing all major functionalities of the Instagram platform.",
    stack: ["ASP.NET WEB API", "Angular", "SignalR", "Sql Server"],
    images: [insta1,insta2,insta3],
    links: [
      "https://wizardamaninsta.netlify.app/",
      "https://github.com/wizard-aka-aman/instagram_latest"
    ]
  },
  {
    name: "Skribbl.io",
    description: "Skribble is a fun, interactive web-based multiplayer game where users can draw, guess, and compete in real-time. Players take turns sketching a given word while others try to guess it correctly within a time limit. The platform encourages creativity, quick thinking, and collaboration.",
    stack: ["ASP.NET WEB API", "Angular", "SignalR", "Sql Server"],
    images: [sk1],
    links: [
      "https://wizardamanskribbl.netlify.app/",
      "https://github.com/wizard-aka-aman/Skribbl/"
    ]
  }
  ])

  const mappedProjects = projects.map(({ name, description, stack, images, links }) => {
    return <SingleProject key={name} name={name} description={description} stack={stack} images={images} links={links} />
  })
  return (
    <section className="projects">
      <div className="projects-inner">
        <h1 id="projects">PROJECTS</h1>

        <div className="projects-container">
          {mappedProjects}
        </div>

        <a href="https://github.com/wizard-aka-aman" target="_blank" >
          <button className="view-more">
            View more on Github
            <img src={arrow} alt="" />
          </button>
        </a>

      </div>
    </section>
  )
}

export default Projects