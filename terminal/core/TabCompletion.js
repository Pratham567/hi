/**
 * TabCompletion handles tab completion for commands
 * Provides intelligent command completion based on partial input
 */

import { COMMAND_GROUPS } from '../constants/commands.js';

export class TabCompletion {
    constructor() {
        this.allCommands = this.getAllAvailableCommands();
    }

    /**
     * Get all available commands from command groups
     * @returns {Array<string>} - Array of all available commands
     */
    getAllAvailableCommands() {
        const commands = new Set();
        
        // Add all commands from command groups
        Object.values(COMMAND_GROUPS).forEach(group => {
            group.forEach(cmd => commands.add(cmd));
        });
        
        // Add common commands that might not be in groups
        ['help', 'clear'].forEach(cmd => commands.add(cmd));
        
        return Array.from(commands).sort();
    }

    /**
     * Get command completions for partial input
     * @param {string} partialCommand - Partial command to complete
     * @returns {Object} - Completion result with matches and completion
     */
    getCompletions(partialCommand) {
        const trimmed = partialCommand.trim().toLowerCase();
        
        if (!trimmed) {
            return {
                matches: [],
                completion: '',
                hasMultipleMatches: false
            };
        }

        // Find all commands that start with the partial input
        const matches = this.allCommands.filter(cmd => 
            cmd.toLowerCase().startsWith(trimmed)
        );

        if (matches.length === 0) {
            return {
                matches: [],
                completion: partialCommand,
                hasMultipleMatches: false
            };
        }

        if (matches.length === 1) {
            // Single match - complete the command
            return {
                matches: [matches[0]],
                completion: matches[0],
                hasMultipleMatches: false
            };
        }

        // Multiple matches - find common prefix
        const commonPrefix = this.findCommonPrefix(matches);
        
        return {
            matches: matches,
            completion: commonPrefix.length > trimmed.length ? commonPrefix : partialCommand,
            hasMultipleMatches: true
        };
    }

    /**
     * Find the longest common prefix among an array of strings
     * @param {Array<string>} strings - Array of strings
     * @returns {string} - Common prefix
     */
    findCommonPrefix(strings) {
        if (strings.length === 0) return '';
        if (strings.length === 1) return strings[0];

        let prefix = strings[0];
        
        for (let i = 1; i < strings.length; i++) {
            while (strings[i].indexOf(prefix) !== 0) {
                prefix = prefix.substring(0, prefix.length - 1);
                if (prefix === '') return '';
            }
        }
        
        return prefix;
    }

    /**
     * Get formatted completion suggestions for display
     * @param {Array<string>} matches - Array of matching commands
     * @returns {string} - Formatted suggestions string
     */
    formatSuggestions(matches) {
        if (matches.length === 0) {
            return 'No matching commands found.';
        }

        if (matches.length === 1) {
            return `Completed: ${matches[0]}`;
        }

        const maxDisplay = 10;
        const displayMatches = matches.slice(0, maxDisplay);
        const suggestions = displayMatches.join(', ');
        
        if (matches.length > maxDisplay) {
            return `Possible completions (${matches.length}): ${suggestions}... and ${matches.length - maxDisplay} more`;
        }
        
        return `Possible completions (${matches.length}): ${suggestions}`;
    }

    /**
     * Handle tab completion for input
     * @param {string} currentInput - Current input value
     * @returns {Object} - Tab completion result
     */
    handleTabCompletion(currentInput) {
        const result = this.getCompletions(currentInput);
        
        return {
            newInput: result.completion,
            suggestions: result.hasMultipleMatches ? this.formatSuggestions(result.matches) : null,
            completed: !result.hasMultipleMatches && result.matches.length === 1
        };
    }
}
