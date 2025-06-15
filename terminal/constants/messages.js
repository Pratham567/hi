/**
 * All text messages, prefixes, and responses
 */

export const GREET_KEYWORDS = [
    'Hello (English, USA)', 'Bonjour (French, France)', 'Guten Tag (German, Germany)', 'Ciao (Italian, Italy)',
    'Hola (Spanish, Spain)', 'Salut (Romanian, Romania)', 'Hallo (Dutch, Netherlands)', 'Hej (Swedish, Sweden)', 'Olá (Portuguese, Portugal)',
    'Ni hao (Mandarin Chinese, China)', 'Konnichiwa (Japanese, Japan)', 'Annyeonghaseyo (Korean, South Korea)',
    'Salaam (Arabic, Saudi Arabia)', 'Shalom (Hebrew, Israel)', 'Namaste (Hindi, India)', 'Sawubona (Zulu, South Africa)',
    'Jambo (Swahili, Kenya)', 'Ayubowan (Sinhala, Sri Lanka)', 'Marhaba (Moroccan Arabic, Morocco)', 'Saluton (Esperanto, International)'
];

export const FAILED_RESULT_PREFIX_ACTIONS = [
    'Oops', 'Ahh', 'Oh no', "I'm sorry", 'Apologies', 'Whoops', 'Uh-oh',
    "That's bad", 'Yikes', 'Oh boy', 'Dang', 'Pardon', 'Shoot',
    "Geez", "My bad", "Bummer", "Oh dear", "Drat", "Alas", "Aw man", "Rats",
    "Well, that's not good", "Oh gosh", "Sorry about that", "Fiddlesticks",
    "Oopsie daisy", "Darn it", "Ouch", "Mea culpa", "How unfortunate"
];

export const FAILED_RESULT_PREFIXES = [
    "this command is not possible", "this is invalid", "this seems incorrect",
    "that seems invalid", "this is an invalid request", "this is incorrect",
    "this cannot be done", "this command cannot be executed", "that's not a valid option",
    "that's an invalid request", "that's not allowed", "this action is not permitted",
    "this request is not recognized", "that's not a valid input", "I can't do that",
    "the command is not available yet", "the system is unable to process that request",
    "the request is not supported", "the request is not possible at this time",
    "that's not a valid operation", "I'm afraid I can't comply with that request",
    "that's an unrecognized command", "I cannot recognize that command",
    "I cannot recognize the request", "I cannot fulfill that command",
    "I cannot fulfil that request", "that's not a valid choice",
    "that's not a valid selection", "that's not a supported option",
    "that's not a valid command", "I don't understand the request",
    "I don't understand the command", "the input is not recognized",
    "the input is not valid", "the input is incoorect", "the input cannot be processed",
    "the request is not feasible", "the request is not allowed",
    "the request is not permitted", "that's not a valid request"
];

export const HELP_CMD_PREFIXES = [
    "Try one of the following commands", "Only the following commands are permitted",
    "You can only use either of the following commands", "You can only use one of the following commands",
    "Please use either of the following commands", "Only the following requests are allowed",
    "Only the following commands are allowed", "Request will only be processed for the following commands",
    "Request will only be processed for the following options", "Use either of the following options",
    "I can only responsed to the following commands", "I can only answer to the following commands",
    "Please choose one of the following commands", "You are only permitted to use one of the following commands",
    "You can use the following commands", "Only the following requests will be processed",
    "These are the only commands that are allowed", "You may only choose from the following options",
    "The following commands are the only ones that will be recognized",
    "The system will only respond to the following commands", "These are the only valid commands",
    "The following commands are the only ones that will work", "The following commands are supported",
    "The following options are available", "Please choose from the following authorized commands",
    "These are the only acceptable commands", "Please use one of the following valid options",
    "The system will only accept the following requests",
    "These are the only commands that will be recognized by the system",
    "Only the following inputs will be processed by the system",
    "The following commands are the only ones that will be executed",
    "The following commands are the only ones that are currently available",
    "The system can only respond to the following authorized commands",
    "Only the following actions are allowed", "The following actions are the only ones that will be allowed",
    "These are the only permissible commands for this operation",
    "These are the only commands that the system is configured to handle",
    "Please use one of the following supported commands",
    "The following actions are the only ones that will be processed",
    "The system recognizes only the following commands",
    "The system will only respond to the following authorized inputs",
    "Only the following operations are allowed in this context",
    "Please use one of the following available commands",
    "The following commands are the only ones that will result in successful processing",
    "These are the only commands that are currently supported",
    "Please choose from the following list of available commands",
    "Only the following inputs will result in successful processing",
    "These are the only commands that will be processed by the system",
    "Only the following requests will be processed",
    "The following commands are the only ones that will work",
    "These are the only commands that will be processed successfully by the system"
];

export const BLOCKED_CMD_RESULTS = [
    "I cannot let you run that", "There's no way I can let you run that",
    "Nice try, but I can't let that happen", "That's not something I can allow",
    "I'm sorry, but I can't let you do that", "I'm afraid I can't authorize that action",
    "I can't give you permission to do that", "Unfortunately, that operation is not permitted",
    "Access denied. That action cannot be executed", "That request cannot be authorized at this time",
    "Sorry, that action is restricted", "I'm sorry, but I cannot grant you the necessary access to do that",
    "That operation is outside the scope of your authority",
    "I'm sorry, but that action goes beyond the limits of what I can permit",
    "I'm sorry, but that action is not permitted for you", "I'm afraid I cannot comply with that request",
    "I'm sorry, but that request cannot be processed",
    "I'm sorry, but I don't have the authority to permit that", "I'm afraid I cannot execute that",
    "That request is not possible given the current system configuration",
    "I'm sorry, but that feature is not permitted at this time",
    "Unfortunately, that action is not allowed by this system",
    "I'm afraid I cannot grant you the necessary permissions to do that",
    "That request goes beyond the scope of current user", "I'm sorry, but that action is prohibited",
    "Access to that function is restricted for security reasons",
    "I'm afraid that action is beyond the scope of current user",
    "I'm sorry, but that action cannot be performed for technical reasons",
    "I'm afraid I cannot comply with that request due to system restrictions",
    "I'm sorry, but that request cannot be fulfilled due to system constraints"
];

export const COMMAND_RESPONSES = {
    BIO: "Pratham is a software developer currently working at Cisco 5G team. He builds highly scalable distributed network applications using some of the best industry practices when it comes to managing and monitoring those applications. He has experience in building common libraries so that the developers can focus more on business logic, avoid code duplication and develop faster. He has also built highly distributed pipelines for efficient testing and deployments. He is fascinated by Cloud and Data. Cyber Security takes up most of his free time. If you are into security, you'll vibe :p",

    CONTACT: "Pratham is reachable at: go4pratham0897@gmail.com. You maybe be looking for the following commands: linkedin, github, about"
};

export const RANDOM_FACTS = [
    "Pratham has a bachelors degree in Chemical Engineering.",
    "Pratham has won the President's Gold Medal Award for his all round performance and his contributions to the department/college/society..",
    "Pratham has travelled to 3 different countries.",
    "Pratham has been very active in sports and have won multiple medls during college and holds records like maximum push-ups, maximum pull-ups in a go.",
    "Pratham has learnt development by himself.",
    "Pratham has a deep interest in cybersecurity, specially in reverse engineering.",
    "Pratham files taxes by himself.",
    "Pratham has won medals in body-building competitions.",
    "Pratham like to eat neew things, but he's vegetarian.",
    "Pratham's favourite fruit is apple.",
    "Please try again....",
    "Pratham believes in giving back to the society, hence he has been part of various social initiatives in college.",
    "Pratham has volunteered with Robinhood Army.",
    "Pratham has published a research paper on biofuel production from wheat straw in pre-final year of his bachelor's.",
    "Pratham has been a student mentor in his college.",
    "Pratham, along with a few other Alumni of IITR, has developed Alumni Mentorship Program for the benefit of current students of IIT.",
    "Pratham loves to travel.",
    "Pratham dreams of having a Vanity Van one day.",
    "Pratham dreams of setting up a Research and Development Lab in India.",
    "Pratham wants to stay in India in long term.",
    "For Pratham, job quality matters more than money.",
    "Pratham has refused offers from big companies like Amazon, Oracle....",
    "Pratham loves to reach technical blogs, not he doesn't want to go for higher studies.",
    "Prtham's friend call hin: SAMA.",
    "Pratham likes to play badminton.",
    "Pratham was part of team Athletics of IIT Roorkee.",
    "Pratham has run marathon since he was in first year at college.",
    "Pratham can write code in multiple languages.",
    "This website was developed by Pratham, just for fun.",
    "Pratham believes more in long term investment than short term swings.",
    "Pratham can talk about sports, finance, life, games, cars.",
    "Pratham is reachable at: go4pratham0897@gmail.com",
    "This website doesn't use AI, but may use in future.",
    "Pratham was awarded Student of the Year Award in his pre-final year of bachelors.",
    "Pratham has won Heritage Award for all-round excellence award back-to-back for 3 consecutive years.",
    "Pratham has won Special Contribution to the Department Award for consecutive 2 years.",
    "Pratham was an Undergraduate Teaching Assistant in his college, supporting freshers with a smooth transition to their college life.",
    "The first book Pratham purchased for his interest was: Computer Networks: A top down approach.",
    "Pratham prefer Microservices over Monoliths.",
    "Pratham prefers backend over frontend.",
    "Pratham can build CICD pipelines from scratch.",
    "Pratham can develop highly scalable, high throughput applications.",
    "Pratham can build asynchronous servers.",
    "Pratham can design and develop a production grade product, including microservices, libraries, testing pipelines, deployment, etc.",
    "Pratham is not active on Social Media."
];

export const PROJECTS_DATA = {
    intro: "Welcome to Pratham's project showcase! Here are some of the key projects I've worked on:",

    samaResponse: "SAMA is what my friends call me! It's a nickname that stuck from college days. You can explore my projects using the 'projects' command to see what I've been building.",

    projects: [
        {
            name: "Distributed Network Applications at Cisco",
            description: "Building highly scalable 5G network applications with focus on performance and reliability.",
            techStack: ["Go", "Kubernetes", "Docker", "gRPC", "Prometheus", "Grafana"],
            status: "Active Development",
            link: null,
            highlights: [
                "Designed microservices architecture for 5G core network functions",
                "Implemented distributed monitoring and alerting systems",
                "Built common libraries to accelerate development across teams",
                "Optimized performance for high-throughput network traffic"
            ]
        },
        {
            name: "Terminal Portfolio Website",
            description: "Interactive terminal-style portfolio website built with vanilla JavaScript.",
            techStack: ["JavaScript", "HTML5", "CSS3", "ES6 Modules"],
            status: "Completed",
            link: "https://github.com/Pratham567/terminal-portfolio",
            highlights: [
                "Modular architecture with command handlers",
                "Typing animations and interactive terminal experience",
                "Responsive design for mobile and desktop",
                "Command history and tab completion features"
            ]
        },
        {
            name: "CI/CD Pipeline Framework",
            description: "Automated testing and deployment pipelines for microservices ecosystem.",
            techStack: ["Jenkins", "Docker", "Kubernetes", "Helm", "GitLab CI"],
            status: "Production",
            link: null,
            highlights: [
                "Zero-downtime deployments with blue-green strategy",
                "Automated testing including unit, integration, and e2e tests",
                "Infrastructure as Code with Terraform",
                "Multi-environment promotion workflows"
            ]
        },
        {
            name: "Biofuel Production Research",
            description: "Research project on sustainable biofuel production from agricultural waste.",
            techStack: ["MATLAB", "Chemical Process Simulation", "Data Analysis"],
            status: "Published",
            link: "https://example.com/research-paper",
            highlights: [
                "Published research paper in peer-reviewed journal",
                "Developed novel process for wheat straw conversion",
                "Achieved 15% improvement in yield efficiency",
                "Presented findings at international conference"
            ]
        },
        {
            name: "Alumni Mentorship Platform",
            description: "Platform connecting IIT Roorkee alumni with current students for mentorship.",
            techStack: ["Node.js", "React", "MongoDB", "Express.js"],
            status: "Active",
            link: null,
            highlights: [
                "Facilitated 500+ mentor-mentee connections",
                "Built matching algorithm based on interests and career goals",
                "Integrated video calling and messaging features",
                "Deployed on AWS with auto-scaling capabilities"
            ]
        }
    ]
};
