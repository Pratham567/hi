/**
 * Base class for all command handlers
 */

import { GREET_KEYWORDS } from '../constants/messages.js';

export class BaseCommandHandler {
    constructor() {
        this.supportedCommands = [];
    }

    /**
     * Check if this handler can process the given command
     * @param {string} cmd - Command to check
     * @returns {boolean} - True if handler supports the command
     */
    canHandle(cmd) {
        return this.supportedCommands.includes(cmd.toLowerCase());
    }

    /**
     * Process the command and return result text
     * @param {string} cmd - Command to process
     * @returns {string} - Result text
     */
    handle(cmd) {
        throw new Error('handle method must be implemented by subclasses');
    }

    /**
     * Perform any special actions after command execution
     * @param {string} cmd - Command that was executed
     */
    performAction(cmd) {
        // Default implementation does nothing
        // Override in subclasses if special actions are needed
    }

    /**
     * Get a random element from an array
     * @param {Array} array - Array to pick from
     * @returns {*} - Random element
     */
    getRandomElement(array) {
        return array[Math.floor(Math.random() * array.length)];
    }

    /**
     * Get a greeting prefix
     * @returns {string} - Random greeting
     */
    getGreeting() {
        return this.getRandomElement(GREET_KEYWORDS) + "! ";
    }

    /**
     * Get current date and time as a formatted string
     * @returns {string} - Formatted date/time
     */
    getPrettyDateTime() {
        const now = new Date();
        const options = {
            dateStyle: 'long',
            timeStyle: 'medium',
            hour12: true
        };
        return now.toLocaleString('en-US', options);
    }
}
