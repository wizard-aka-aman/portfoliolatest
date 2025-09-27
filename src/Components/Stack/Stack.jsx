import { useState } from "react"
import js from "../../assets/icons/javascript-original.svg"
import bt from "../../assets/icons/image.webp"
import angular from "../../assets/icons/angular_icon_gradient.jpg"
import SingleStack from "../SingleStack/SingleStack"
import asp from "../../assets/icons/asp_net_128_px.webp"
import sql from "../../assets/icons/microsoft_sql_server.webp"
import git from "../../assets/icons/github-icon-1-logo.webp"
import c from "../../assets/icons/c.webp"
import "./Stack.css"

function Stack() {
   const [stack, setStack] = useState([
  { name: "Sql Server", icon: sql },
  { name: "ASP.NET", icon: asp },
  { name: "JavaScript", icon: js },
  { name: "BootStrap", icon: bt },
  { name: "Angular", icon: angular },
  { name: "Git & Github", icon: git },
  { name: "C#", icon: c },

]);

const mappedStack = [...stack].reverse().map(({ icon, name }) => {
  return <SingleStack key={name} icon={icon} name={name} />;
});
  return (
    <section className="stack">
        <div className="stack-inner">
              <h1 id="stack">TECH STACK</h1>

        <div className="stack-container">
        {mappedStack}
        </div>
        </div>
      
    </section>
  )
}

export default Stack