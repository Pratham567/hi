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
        return `${greeting}${helpPrefix}: ${SUPPORTED_COMMANDS}. ${COMING_SOON_COMMANDS}`;
    }
}
