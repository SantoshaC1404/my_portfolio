// Project Section Logo's
import chatImage from "../../assets/work_logo/chatapp_reference.jpg";
import scmLogo from "../../assets/work_logo/scm_logo.png";
import authAppImage from "../../assets/work_logo/auth_app.png";

export const projects = [

    {
        id: 0,
        title: "Real Time Chat Application",
        description:
            "A real-time chat application that allows users to communicate instantly. It features user authentication, multiple chat rooms, and a responsive design for seamless interaction across devices. Built with React.js for the frontend and Spring Boot with Socket.io for real-time communication on the backend.",
        image: chatImage,
        tags: ["HTML", "CSS", "JavaScript", "React JS", "API", "Spring Boot"],
        github: "https://github.com/SantoshaC1404/chat_app",
    },

    {
        id: 1,
        title: "Auth App",
        description:
            "A full-stack authentication application featuring secure user registration and login with JWT-based authentication, password hashing, and protected routes. Built with React.js on the frontend and a Spring Boot backend with MySQL for user data storage.",
        image: authAppImage,
        tags: ["Spring Boot", "React JS", "MYSQL", "JWT",],
        github: "https://github.com/SantoshaC1404/auth-app/tree/main",
        webapp: "",
    },

    {
        id: 2,
        title: "Smart Contact Manager",
        description:
            "A web-based contact management application that allows users to store, manage, and organize their contacts efficiently. It features user authentication, CRUD operations for contacts, and a responsive design for seamless interaction across devices. Built with React.js for the frontend and Spring Boot with MySQL for the backend.",
        image: scmLogo,
        tags: ["React JS", "Spring Boot", "MySQL", "HTML", "CSS", "JavaScript"],
        github: "https://github.com/SantoshaC1404/scm/tree/main",
        webapp: "",
    },
];