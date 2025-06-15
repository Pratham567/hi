/**
 * CommandRouter routes commands to appropriate handlers
 * Enhanced with fuzzy matching, aliases, and project navigation
 */

import { HelpCommandHandler } from './HelpCommandHandler.js';
import { InfoCommandHandler } from './InfoCommandHandler.js';
import { ExternalCommandHandler } from './ExternalCommandHandler.js';
import { UtilityCommandHandler } from './UtilityCommandHandler.js';
import { ProjectsCommandHandler } from './ProjectsCommandHandler.js';
import { CommandMatcher } from '../core/CommandMatcher.js';
import { COMMAND_GROUPS } from '../constants/commands.js';

export class CommandRouter {
    constructor() {
        this.handlers = [
            new HelpCommandHandler(),
            new InfoCommandHandler(),
            new ExternalCommandHandler(),
            new ProjectsCommandHandler(),
            new UtilityCommandHandler()
        ];
        this.commandMatcher = new CommandMatcher();
        this.projectsHandler = this.handlers.find(h => h instanceof ProjectsCommandHandler);
        this.allCommands = this.getAllAvailableCommands();
    }

    /**
     * Get all available commands from all handlers
     * @returns {Array<string>} - Array of all available commands
     */
    getAllAvailableCommands() {
        const commands = new Set();

        // Add commands from command groups
        Object.values(COMMAND_GROUPS).forEach(group => {
            group.forEach(cmd => commands.add(cmd));
        });

        // Add common commands
        ['help', 'clear'].forEach(cmd => commands.add(cmd));

        return Array.from(commands);
    }

    /**
     * Route a command to the appropriate handler with enhanced matching
     * @param {string} cmd - Command to route
     * @returns {Object} - Object containing result text and handler
     */
    route(cmd) {
        const normalizedCmd = cmd.toLowerCase().trim();

        // Check if we're in projects navigation mode
        if (this.projectsHandler && this.projectsHandler.isInNavigationMode()) {
            const navResult = this.projectsHandler.handleNavigation(normalizedCmd);
            if (navResult !== null) {
                return {
                    resultText: navResult,
                    handler: this.projectsHandler,
                    command: normalizedCmd
                };
            }
        }

        // Try alias resolution first
        const resolvedCmd = this.commandMatcher.resolveAlias(normalizedCmd);

        // Find the first handler that can handle this command (original or resolved)
        for (const handler of this.handlers) {
            if (handler.canHandle(resolvedCmd) || handler.canHandle(normalizedCmd)) {
                const cmdToUse = handler.canHandle(resolvedCmd) ? resolvedCmd : normalizedCmd;
                const resultText = handler.handle(cmdToUse);
                return {
                    resultText,
                    handler,
                    command: cmdToUse,
                    originalCommand: normalizedCmd,
                    wasAlias: resolvedCmd !== normalizedCmd
                };
            }
        }

        // Try fuzzy matching for typos
        const fuzzyMatch = this.commandMatcher.findBestMatch(normalizedCmd, this.allCommands);
        if (fuzzyMatch && fuzzyMatch.confidence > 0.6) {
            // Try to route the suggested command
            for (const handler of this.handlers) {
                if (handler.canHandle(fuzzyMatch.command)) {
                    const resultText = handler.handle(fuzzyMatch.command);
                    const suggestionText = `Did you mean '${fuzzyMatch.command}'? Executing it for you...\n\n${resultText}`;
                    return {
                        resultText: suggestionText,
                        handler,
                        command: fuzzyMatch.command,
                        originalCommand: normalizedCmd,
                        wasFuzzyMatch: true
                    };
                }
            }
        }

        // If no match found, provide suggestions
        const utilityHandler = this.handlers.find(h => h instanceof UtilityCommandHandler);
        const suggestions = this.commandMatcher.getSuggestions(normalizedCmd, this.allCommands);

        let errorText = utilityHandler.getDefaultErrorResponse();
        if (suggestions.length > 0) {
            errorText += `\n\nDid you mean one of these? ${suggestions.join(', ')}`;
        }

        return {
            resultText: errorText,
            handler: utilityHandler,
            command: normalizedCmd,
            suggestions: suggestions
        };
    }
}
