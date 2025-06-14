/**
 * Handler for informational commands (bio, contact)
 */

import { BaseCommandHandler } from './BaseCommandHandler.js';
import { COMMAND_GROUPS } from '../constants/commands.js';
import { COMMAND_RESPONSES } from '../constants/messages.js';

export class InfoCommandHandler extends BaseCommandHandler {
    constructor() {
        super();
        this.supportedCommands = [
            ...COMMAND_GROUPS.BIO,
            ...COMMAND_GROUPS.CONTACT
        ];
    }

    handle(cmd) {
        const greeting = this.getGreeting();
        
        if (COMMAND_GROUPS.BIO.includes(cmd)) {
            return `${greeting}Here's a quick info about Pratham. ${COMMAND_RESPONSES.BIO}`;
        }
        
        if (COMMAND_GROUPS.CONTACT.includes(cmd)) {
            return `${greeting}${COMMAND_RESPONSES.CONTACT}`;
        }
        
        return `${greeting}Command not recognized.`;
    }
}
