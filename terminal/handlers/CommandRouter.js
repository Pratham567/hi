/**
 * CommandRouter routes commands to appropriate handlers
 */

import { HelpCommandHandler } from './HelpCommandHandler.js';
import { InfoCommandHandler } from './InfoCommandHandler.js';
import { ExternalCommandHandler } from './ExternalCommandHandler.js';
import { UtilityCommandHandler } from './UtilityCommandHandler.js';

export class CommandRouter {
    constructor() {
        this.handlers = [
            new HelpCommandHandler(),
            new InfoCommandHandler(),
            new ExternalCommandHandler(),
            new UtilityCommandHandler()
        ];
    }

    /**
     * Route a command to the appropriate handler
     * @param {string} cmd - Command to route
     * @returns {Object} - Object containing result text and handler
     */
    route(cmd) {
        const normalizedCmd = cmd.toLowerCase().trim();
        
        // Find the first handler that can handle this command
        for (const handler of this.handlers) {
            if (handler.canHandle(normalizedCmd)) {
                const resultText = handler.handle(normalizedCmd);
                return {
                    resultText,
                    handler,
                    command: normalizedCmd
                };
            }
        }
        
        // If no specific handler found, use utility handler for default response
        const utilityHandler = this.handlers.find(h => h instanceof UtilityCommandHandler);
        const resultText = utilityHandler.getDefaultErrorResponse();
        
        return {
            resultText,
            handler: utilityHandler,
            command: normalizedCmd
        };
    }
}
