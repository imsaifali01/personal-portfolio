"use client";

import { motion } from "framer-motion";

import {
  SiGit,
  SiGithub,
  SiPostman,
  SiMysql,
} from "react-icons/si";

import { VscVscode } from "react-icons/vsc";
import { FaChrome } from "react-icons/fa";
import { RiClaudeFill } from "react-icons/ri";
import { RxVercelLogo } from "react-icons/rx";
import { AiFillOpenAI } from "react-icons/ai";

import "./Tools.css";


const tools = [
  {
    id: "01",
    name: "VS Code",
    category: "Code Editor",
    icon: VscVscode,
    className: "vscode",
  },

  {
    id: "02",
    name: "Git",
    category: "Version Control",
    icon: SiGit,
    className: "git",
  },

  {
    id: "03",
    name: "GitHub",
    category: "Code Hosting",
    icon: SiGithub,
    className: "github",
  },

  {
    id: "04",
    name: "Postman",
    category: "API Testing",
    icon: SiPostman,
    className: "postman",
  },

  {
    id: "05",
    name: "Chrome DevTools",
    category: "Debugging",
    icon: FaChrome,
    className: "chrome",
  },

  {
    id: "06",
    name: "MySQL",
    category: "Database",
    icon: SiMysql,
    className: "mysql",
  },

  {
    id: "07",
    name: "Claude",
    category: "AI Assistant",
    icon: RiClaudeFill,
    className: "claude",
  },

  {
    id: "08",
    name: "ChatGPT",
    category: "AI Assistant",
    icon: AiFillOpenAI,
    className: "chatgpt",
  },

  {
    id: "09",
    name: "Vercel",
    category: "Deployment",
    icon: RxVercelLogo,
    className: "vercel",
  },
];


function Tools() {
  return (
    <section
      className="tools section"
      id="tools"
    >

      <div className="container">

        {/* =================================
            HEADING
        ================================= */}

        <motion.div
          className="tools-heading"

          initial={{
            opacity: 0,
            y: 30,
          }}

          whileInView={{
            opacity: 1,
            y: 0,
          }}

          viewport={{
            once: true,
          }}

          transition={{
            duration: 0.7,
          }}
        >

          <p className="section-label">
            DEVELOPMENT STACK
          </p>

          <h2 className="section-title">
            Tools I <span>Use</span>
          </h2>

          <p className="section-subtitle">
            Tools and platforms I use to build,
            test and manage modern software projects.
          </p>

        </motion.div>


        {/* =================================
            HEADER
        ================================= */}

        <div className="tools-list-header">

          <span>
            DEVELOPMENT TOOLS
          </span>

        </div>


        {/* =================================
            MARQUEE
        ================================= */}

        <div className="tools-marquee">

          <div className="tools-track">

            {/* FIRST SET */}

            {tools.map((tool) => {

              const Icon = tool.icon;

              return (
                <div
                  className="tool-item"
                  key={`first-${tool.id}`}
                >

                  <Icon
                    className={`tool-icon ${tool.className}`}
                    size={34}
                  />

                  <div className="tool-info">

                    <span className="tool-number">
                      {tool.id}
                    </span>

                    <h3>
                      {tool.name}
                    </h3>

                    <p>
                      {tool.category}
                    </p>

                  </div>

                </div>
              );
            })}


            {/* SECOND SET
                Required for seamless infinite loop
            */}

            {tools.map((tool) => {

              const Icon = tool.icon;

              return (
                <div
                  className="tool-item"
                  key={`second-${tool.id}`}
                  aria-hidden="true"
                >

                  <Icon
                    className={`tool-icon ${tool.className}`}
                    size={34}
                  />

                  <div className="tool-info">

                    <span className="tool-number">
                      {tool.id}
                    </span>

                    <h3>
                      {tool.name}
                    </h3>

                    <p>
                      {tool.category}
                    </p>

                  </div>

                </div>
              );
            })}

          </div>

        </div>

      </div>

    </section>
  );
}

export default Tools;
