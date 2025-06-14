/**
 * Handler for commands that open external links
 */

import { BaseCommandHandler } from './BaseCommandHandler.js';
import { COMMAND_GROUPS } from '../constants/commands.js';
import { APP_CONFIG, TERMINAL_CONFIG } from '../constants/appConfig.js';

export class ExternalCommandHandler extends BaseCommandHandler {
    constructor() {
        super();
        this.supportedCommands = [
            ...COMMAND_GROUPS.RESUME,
            ...COMMAND_GROUPS.LINKEDIN,
            ...COMMAND_GROUPS.GITHUB
        ];
    }

    handle(cmd) {
        const greeting = this.getGreeting();
        
        if (COMMAND_GROUPS.RESUME.includes(cmd)) {
            return `${greeting}Thanks for the query. Get my resume here: ${APP_CONFIG.URLS.RESUME}. Hold on, opening in a new tab. Please check if the pop-ups are not blocked`;
        }
        
        if (COMMAND_GROUPS.LINKEDIN.includes(cmd)) {
            return `${greeting}Connect with Pratham on LinkedIn here: ${APP_CONFIG.URLS.LINKEDIN}. Hold on, opening in a new tab. Please check if the pop-ups are not blocked`;
        }
        
        if (COMMAND_GROUPS.GITHUB.includes(cmd)) {
            return `${greeting}Most of the Pratham's contribution goes to github enterprise, hence they may not be visible in his public profile. Here is Pratham's github url: ${APP_CONFIG.URLS.GITHUB}. Hold on, opening in a new tab. Please check if the pop-ups are not blocked`;
        }
        
        return `${greeting}Command not recognized.`;
    }

    performAction(cmd) {
        const delay = TERMINAL_CONFIG.EXTERNAL_LINK_DELAY;
        
        if (COMMAND_GROUPS.RESUME.includes(cmd)) {
            setTimeout(() => {
                window.open(APP_CONFIG.URLS.RESUME, "_blank");
            }, delay);
        } else if (COMMAND_GROUPS.LINKEDIN.includes(cmd)) {
            setTimeout(() => {
                window.open(APP_CONFIG.URLS.LINKEDIN, "_blank");
            }, delay);
        } else if (COMMAND_GROUPS.GITHUB.includes(cmd)) {
            setTimeout(() => {
                window.open(APP_CONFIG.URLS.GITHUB, "_blank");
            }, delay);
        }
    }
}
