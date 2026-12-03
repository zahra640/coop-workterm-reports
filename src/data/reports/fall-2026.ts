// Work term 02 — Vehikl, Fall 2026.

import type { ReportContent } from "./types";

const fall2026: ReportContent = {
    eyebrow: "Work term 02",
    title: "Software Developer @ Vehikl",

    facts: [
        { label: "Term", value: "02 of 05" },
        { label: "Employer", value: "Vehikl" },
        { label: "Program", value: "SE Co-op" },
        { label: "Dates", value: "Sept-Dec 2026" },
    ],

    sections: [
        {
            title: "Introduction",
            paragraphs: [
                "From September to December 2026, I completed my second Software Developer Co-op work term at Vehikl. Building on the experience I gained during my first term, I had the opportunity to take on more ownership, contribute to more technical challenges, and deepen my understanding of software development. Throughout the workterm, I worked on developing backend and frontend functionality, integrating new technologies, and improving the performance and reliability of existing systems. This term allowed me to become more confident in approaching unfamiliar problems, making technical decisions, and contributing to a collaborative development team.",
            ],
        },
        {
            title: "The Employer",
            paragraphs: [
                "Vehikl is a software consultancy based in Waterloo, Ontario, that specializes in building and maintaining custom web and mobile applications. The company works with clients across a variety of industries and focuses primarily on PHP and Laravel. Vehikl emphasizes writing clean, maintainable code and used practices such as test-driven development to deliver reliable software solutions. One of the things that makes Vehikl's work environment unique is its strong emphasis on collaboration and continuous learning. Developers regularly participate in mob and pair programming, allowing team members to work through challenges together and share different perspectives. The company also holds daily Growth Sessions, monthly Lightning Talks, and book clubs, which provide lots of opportunities to explore new concepts, develop technical skills, and learn from one another. These practices create an environment where learning is an ongoing part of the workday rather than something limited to individual development.",
            ],
        },
        {
            title: "Goals",
            paragraphs: [
                "For my second work term, I wanted to build on the foundation I developed during my first term at Vehikl and continue strengthening both my technical and professional skills. My goals focused on becoming more confident and independent as a developer, taking greater ownership of technical challenges, and developing a deeper understanding of how larger software systems were designed and maintained. I also established goals that aligned with my day-to-day responsibilities, particularly around backend development, AI integration, and contributing more actively to technical discussions and problem-solving.",
                "From a technical perspective, I wanted to gain more hands-on experience integrating AI into modern web applications, particularly within the Laravel ecosystem. I was also interested in strengthening my understanding of system architecture, improving my ability to navigate unfamiliar codebases, and becoming more comfortable evaluating different technical approaches. Alongside Laravel and PHP, I wanted to gain further experience with technologies such as Redis, Vue, and automated testing tools. Developing these skills through practical experience would help me approach more complex development tasks, make informed technical decisions, and contribute more independently during future work terms.",
                "Overall, I made progress toward all five of my goals throughout the term. I gained substantial practical experience with AI integration, became more confident taking ownership of technical investigations, continued sharing knowledge with the team, and improved my ability to navigate unfamiliar systems. My understanding of software architecture also grew through hands-on experience and independent reading, which I plan to continue into my next work term. The progress I made across all five goals gave me a stronger foundation to keep building on.",
            ],
            goals: [
                {
                    //goal 1
                    status: "Met",
                    met: "met",
                    title: "AI Integration in Laravel",
                    teaser: "Exploring how AI features fit into Laravel by building a reliable, AI-powered feature for a client.",
                    goal: "Explore how AI features can be integrated into Laravel and modern web applications.",
                    actions: "Build or contribute to a Laravel project that integrates an AI API. Explore API calls, prompt design, structured outputs, error handling, RAG, and tools such as the Laravel AI SDK or Prism.",
                    measure: "Complete an AI-integrated Laravel feature or project and an AI/LLM course. Be able to confidently explain how AI APIs can be integrated into Laravel applications.",
                    reflection: "Throughout this work term, I gained experience integrating AI functionality into Laravel through my work on the client's AI agent feature. I contributed to developing and solving challenges involving response persistence, client disconnections, and duplicate responses, which gave me a better understanding of what it takes to build reliable AI-powered applications.",
                },
                {
                    //goal 2
                    status: "Met",
                    met: "met",
                    title: "Greater Ownership and Confidence Within Mob Programming",
                    teaser: "Preparing ahead, leading parts of tasks, and contributing ideas with more confidence during mob sessions.",
                    goal: "Develop greater confidence and ownership when contributing to software development within a mob programming environment.",
                    actions: "Prepare for mob sessions by researching requirements, potential solutions, and technical challenges. Take the lead on portions of increasingly complex tasks and contribute ideas during technical discussions.",
                    measure: "Consistently contribute technical ideas and take ownership of parts of development tasks. Receive feedback from teammates demonstrating increased confidence and participation.",
                    reflection: "Throughout this work term, I became more confident in my abilities and took greater ownership of my work, both when completing tickets independently and when working alongside the team during mob programming. I became more comfortable taking the lead on tasks, researching solutions, and contributing ideas during technical discussions.",
                },
                {
                    //goal 3
                    status: "Met",
                    met: "met",
                    title: "Knowledge Sharing",
                    teaser: "Strengthening my technical communication through a Lightning Talk, Growth Sessions, and sharing research with the team.",
                    goal: "Strengthen my technical communication and knowledge-sharing skills within the Vehikl team.",
                    actions: "Host another technical talk and continue participating in and leading growth sessions to share knowledge with the team.",
                    measure: "Deliver at least one technical talk and continue contributing to growth sessions throughout the work term. Receive feedback from teammates on my ability to communicate technical concepts clearly.",
                    reflection: "Throughout this work term, I presented a Lightning Talk alongside the other co-ops about the internal application we had been building. I also hosted Growth Sessions and shared research findings with the team, which helped me become more comfortable explaining technical concepts and sharing my knowledge with others.",
                },
                {
                    //goal 4
                    status: "Met",
                    met: "met",
                    title: "Strengthen System and Architectural Understanding",
                    teaser: "Building a deeper understanding of software architecture through reading and applying it to real project decisions.",
                    goal: "Develop a deeper understanding of software architecture and how architectural decisions affect maintainability and scalability.",
                    actions: "Read Designing Data-Intensive Applications and learn more about Clean Architecture. Apply concepts from my learning when discussing and contributing to system design and development.",
                    measure: "Complete the selected readings and be able to explain key architectural concepts and apply them when making or discussing technical decisions within projects.",
                    reflection: "Throughout this work term, I developed a better understanding of software architecture through both my work and independent learning. I started reading Designing Data-Intensive Applications and have been working through Head First Design Patterns, while also applying concepts around system reliability, maintainability, and design patterns to the projects I worked on.",
                },
                {
                    //goal 5
                    status: "Met",
                    met: "met",
                    title: "Navigating Unfamiliar Codebases",
                    teaser: "Getting up to speed faster in unfamiliar codebases by tracing data flows and building context independently.",
                    goal: "Improve my ability to quickly understand and contribute to unfamiliar codebases.",
                    actions: "Practice navigating existing projects by tracing data flows, understanding dependencies, and identifying where different pieces of functionality are implemented. Use documentation, debugging tools, and discussions with teammates to build context efficiently.",
                    measure: "Become more comfortable taking on tasks in unfamiliar areas of a codebase and demonstrate that I can understand relevant functionality and begin contributing with less guidance.",
                    reflection: "Throughout this work term, I became much more comfortable navigating unfamiliar codebases and understanding how different parts of an application fit together. Working on a new project, investigating issues, and contributing to different areas of the codebase helped me become more independent and confident when taking on unfamiliar tasks.",
                },
            ],
        },
        {
            title: "Job description",
            paragraphs: [
                "During my second work term at Vehikl, I continued working as a Software Developer Co-op, contributing to the development and maintenance of a large web application. I worked on developing new features, fixing bugs, improving existing functionality, writing and maintaining tests, and researching different technical approaches. Compared to my first work term, I was given more opportunities to take ownership of tasks, investigate problems independently, and determine how different features should be implemented.",
                "One of the main areas I worked on was developing new features for the application, particularly around its AI chat functionality. I worked on several parts of the backend supporting the chat functionality, including adding API endpoints and improving how conversations were handled across web and mobile. I also worked on making the chat experience more reliable by ensuring responses were saved and could be resumed if a user lost their connection. This involved handling interrupted requests, preventing responses from being saved more than once, and making sure unfinished operations could be recovered. In addition to this backend work, I explored different approaches to the chat interface through frontend development spikes and contributed to improvements that made the experience more personalized.",
                "Another significant part of my work involved fixing existing issues and improving the overall codebase. I investigated recurring production errors, resolved failing tests, and worked through warnings and deprecation notices. I also contributed to application upgrades and general maintenance. One accomplishment I was particularly proud of was improving the performance of the PHPUnit test suite. By introducing parallel test execution, improving caching, and making other optimizations, my team and I reduced the time required to run the tests by approximately 50%. This improvement applied to both local development and CI, making it easier to run tests and receive feedback.",
                "A change in my responsibilities this term was the amount of technical research I completed. Rather than always receiving a clearly defined task, I was often given an open-ended question and had to research the problem, compare possible solutions, and recommend an approach. I then worked on implementing several of the solutions we selected. Some of these investigations also helped other developers move forward with their work. I enjoyed this aspect of the term because it challenged me to understand problems more deeply before jumping into implementation. It also gave me more opportunities to share my findings, explain technical trade-offs, and take the lead on parts of the work.",
                "My university coursework provided a strong foundation in programming, data structures, object-oriented design, databases, and version control, which I was able to apply throughout my work term. Working at Vehikl allowed me to build on this knowledge through hands-on experience with technologies such as Laravel, PHP, Vue, Redis, and automated testing. I also developed skills that extended beyond programming, including researching unfamiliar technologies, comparing different approaches, communicating technical recommendations, and collaborating through mob programming. Being able to apply what I had learned in university to real development challenges helped me better understand how these concepts translated into professional software development.",
            ],
        },
        {
            title: "Tech stack",
            paragraphs: ["What I have used, and how much I used each."],
            table: {
                columns: ["Tool", "Where I used it", "Depth"],
                rows: [
                    ["Laravel", "Core backend, REST endpoints, queued jobs", "Daily"],
                    ["Vue", "Frontend inside an existing design system", "Daily"],
                    ["Pest", "Test-first on nearly every ticket", "Daily"],
                    ["MySQL", "Eloquent, migrations, SQL queries", "Weekly"],
                ],
            },
        },
        {
            title: "Conclusion",
            paragraphs: [
                "Looking back on my second work term at Vehikl, I realized how much I had grown since I first joined the company. Building on the experience from my first term, I had the opportunity to work on more complex features, improve existing systems, and take greater ownership of technical challenges. I strengthened my skills across backend and frontend development, gained practical experience with AI integration, and developed a better understanding of system reliability, testing, and software architecture. Most importantly, I became more comfortable approaching unfamiliar problems independently, researching different solutions, and contributing to technical decisions rather than simply following predefined tasks.",
                "Beyond the technical experience, Vehikl's collaborative environment continued to play a significant role in my learning. The daily Growth Sessions provided valuable opportunities to explore new topics, learn from other developers, and expand my understanding beyond my immediate responsibilities. This work term showed me how much I could develop when given the opportunity to take initiative, ask questions, and learn alongside others.",
            ],
        },
        {
            title: "Acknowledgements",
            paragraphs: [
                "I am grateful to Vehikl for welcoming me back for a second work term and providing another opportunity to continue growing as a software developer. Everyone at Vehikl has been incredibly kind, welcoming, and supportive. They are always happy to answer questions, offer guidance, and help work through challenges. I appreciate the time everyone takes to share their knowledge, provide feedback, and include me in technical discussions, all of which have continued to contribute to my growth as a developer.",
                "I have had a great time at Vehikl throughout both of my work terms and am looking forward to returning for Winter 2027. I appreciate everyone who has helped make my experience so rewarding and am excited to continue building on everything I have learned.",
            ],
        },
    ],
};

export default fall2026;
