/**
 * Handler for utility commands (date, random, blocked commands, etc.)
 */

import { BaseCommandHandler } from './BaseCommandHandler.js';
import { COMMAND_GROUPS } from '../constants/commands.js';
import { 
    RANDOM_FACTS, 
    BLOCKED_CMD_RESULTS, 
    FAILED_RESULT_PREFIX_ACTIONS,
    FAILED_RESULT_PREFIXES,
    HELP_CMD_PREFIXES
} from '../constants/messages.js';
import { SUPPORTED_COMMANDS, COMING_SOON_COMMANDS } from '../constants/commands.js';

export class UtilityCommandHandler extends BaseCommandHandler {
    constructor() {
        super();
        this.supportedCommands = [
            ...COMMAND_GROUPS.RANDOM,
            ...COMMAND_GROUPS.DATE,
            ...COMMAND_GROUPS.BLOCKED,
            ...COMMAND_GROUPS.SPECIAL,
            ...COMMAND_GROUPS.DEBUG
        ];
    }

    handle(cmd) {
        const greeting = this.getGreeting();
        
        if (COMMAND_GROUPS.RANDOM.includes(cmd)) {
            return `${greeting}Here's a fact about Pratham. ${this.getRandomElement(RANDOM_FACTS)}`;
        }
        
        if (COMMAND_GROUPS.DATE.includes(cmd)) {
            return `${greeting}The current Date-Time Stamp is: ${this.getPrettyDateTime()}`;
        }
        
        if (COMMAND_GROUPS.BLOCKED.includes(cmd)) {
            return `${this.getRandomElement(FAILED_RESULT_PREFIX_ACTIONS)}! ${this.getRandomElement(BLOCKED_CMD_RESULTS)}.`;
        }
        
        if (COMMAND_GROUPS.SPECIAL.includes(cmd)) {
            return `${greeting}This is a special command. Coming soon.....`;
        }
        
        if (COMMAND_GROUPS.DEBUG.includes(cmd)) {
            return "You have entered the debug section. Please type help and proceed ahead....";
        }
        
        // Default case for unrecognized commands
        return this.getDefaultErrorResponse();
    }

    getDefaultErrorResponse() {
        const errorAction = this.getRandomElement(FAILED_RESULT_PREFIX_ACTIONS);
        const errorPrefix = this.getRandomElement(FAILED_RESULT_PREFIXES);
        const helpPrefix = this.getRandomElement(HELP_CMD_PREFIXES);
        
        return `${errorAction}, ${errorPrefix}. ${helpPrefix}: ${SUPPORTED_COMMANDS}. ${COMING_SOON_COMMANDS}`;
    }
}
