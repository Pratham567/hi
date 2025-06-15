/**
 * Handler for help commands
 */

import { BaseCommandHandler } from './BaseCommandHandler.js';
import { HELP_CMD_PREFIXES } from '../constants/messages.js';
import { SUPPORTED_COMMANDS, COMING_SOON_COMMANDS } from '../constants/commands.js';

export class HelpCommandHandler extends BaseCommandHandler {
    constructor() {
        super();
        this.supportedCommands = ['help'];
    }

    handle(cmd) {
        const greeting = this.getGreeting();
        const helpPrefix = this.getRandomElement(HELP_CMD_PREFIXES);

        const enhancedHelp = `${greeting}${helpPrefix}: ${SUPPORTED_COMMANDS}. ${COMING_SOON_COMMANDS}

🚀 New Features:
• Use ↑/↓ arrow keys to navigate command history
• Press Tab for command completion and suggestions
• Try 'projects' to explore my work with interactive navigation
• Many commands have aliases (e.g., 'h' for help, 'li' for linkedin)
• Typo tolerance - I'll suggest corrections for misspelled commands

💡 Pro Tips:
• Type 'sama' to learn about my nickname
• Use 'projects' then 'next'/'prev' to browse through my projects
• Most commands have multiple aliases - experiment!`;

        return enhancedHelp;
    }
}
