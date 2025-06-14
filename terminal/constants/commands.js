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
    BLOCKED: [
        'sudo', 'root', 'su', 'admin', 'superuser', 'shutdown', 'reboot', 'restart',
        'patch', 'update', 'daemon', 'systemctl', 'edit', 'modify'
    ]
};

export const COMMAND_TYPES = {
    FIXED: ['help', 'linkedin', 'clear', 'resume'],
    ITERATABLE: ['bio', 'man', 'projects', 'home', 'sama']
};

export const SUPPORTED_COMMANDS = "help, resume, bio, linkedin, random, github, contact, date. But don't try to gain access by running commands like sudo";

export const COMING_SOON_COMMANDS = "These commands will come soon: projects, sama, clear, new, man, home";
