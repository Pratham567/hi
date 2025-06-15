/**
 * Command definitions and mappings
 */

export const COMMAND_GROUPS = {
    SPECIAL: ['sama', 'projects'],
    DEBUG: ['h'],
    RESUME: ['resume', 'biodata', 'cv'],
    BIO: ['bio', 'about', 'biography', 'info', 'intro'],
    CONTACT: ['contact', 'email'],
    LINKEDIN: ['linkedin'],
    GITHUB: ['github'],
    RANDOM: ['random'],
    DATE: ['date', 'time'],
    NAVIGATION: ['next', 'prev', 'previous', 'n', 'p', 'list', 'all', 'exit', 'quit', 'q'],
    BLOCKED: [
        'sudo', 'root', 'su', 'admin', 'superuser', 'shutdown', 'reboot', 'restart',
        'patch', 'update', 'daemon', 'systemctl', 'edit', 'modify'
    ]
};

export const COMMAND_TYPES = {
    FIXED: ['help', 'linkedin', 'clear', 'resume'],
    ITERATABLE: ['bio', 'man', 'projects', 'home', 'sama']
};

export const SUPPORTED_COMMANDS = "help, resume, bio, linkedin, random, github, contact, date, projects, sama. But don't try to gain access by running commands like sudo";

export const COMING_SOON_COMMANDS = "These commands will come soon: clear, new, man, home";

export const COMMAND_ALIASES = {
    // Help aliases
    'h': 'help',
    '?': 'help',
    'ls': 'help',
    'dir': 'help',
    'list': 'help',

    // Bio aliases
    'me': 'bio',
    'who': 'bio',
    'profile': 'bio',

    // Contact aliases
    'mail': 'contact',
    'reach': 'contact',
    'connect': 'contact',

    // Social media aliases
    'li': 'linkedin',
    'in': 'linkedin',
    'git': 'github',
    'gh': 'github',
    'code': 'github',

    // Utility aliases
    'now': 'date',
    'today': 'date',
    'rand': 'random',
    'rnd': 'random',
    'fact': 'random',

    // Resume aliases
    'pdf': 'resume'
};
