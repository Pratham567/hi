/**
 * CommandMatcher provides fuzzy matching and alias resolution for commands
 * Handles typo tolerance and command aliases
 */

export class CommandMatcher {
    constructor() {
        this.aliases = this.initializeAliases();
        this.maxEditDistance = 2; // Maximum edit distance for typo tolerance
    }

    /**
     * Initialize command aliases
     * @returns {Map} - Map of aliases to actual commands
     */
    initializeAliases() {
        const aliases = new Map();
        
        // Common aliases
        aliases.set('h', 'help');
        aliases.set('?', 'help');
        aliases.set('ls', 'help');
        aliases.set('dir', 'help');
// Removed the alias 'list' for 'help' to avoid conflict with projects navigation command
        
        // Bio aliases
        aliases.set('about', 'bio');
        aliases.set('me', 'bio');
        aliases.set('who', 'bio');
        aliases.set('profile', 'bio');
        
        // Contact aliases
        aliases.set('mail', 'contact');
        aliases.set('reach', 'contact');
        aliases.set('connect', 'contact');
        
        // Social media aliases
        aliases.set('li', 'linkedin');
        aliases.set('in', 'linkedin');
        aliases.set('git', 'github');
        aliases.set('gh', 'github');
        aliases.set('code', 'github');
        
        // Utility aliases
        aliases.set('now', 'date');
        aliases.set('today', 'date');
        aliases.set('time', 'date');
        aliases.set('rand', 'random');
        aliases.set('rnd', 'random');
        aliases.set('fact', 'random');
        
        // Resume aliases
        aliases.set('cv', 'resume');
        aliases.set('biodata', 'resume');
        aliases.set('pdf', 'resume');
        
        return aliases;
    }

    /**
     * Resolve command alias to actual command
     * @param {string} command - Command to resolve
     * @returns {string} - Resolved command or original if no alias
     */
    resolveAlias(command) {
        const normalized = command.toLowerCase().trim();
        return this.aliases.get(normalized) || normalized;
    }

    /**
     * Calculate Levenshtein distance between two strings
     * @param {string} str1 - First string
     * @param {string} str2 - Second string
     * @returns {number} - Edit distance
     */
    calculateEditDistance(str1, str2) {
        const matrix = [];
        const len1 = str1.length;
        const len2 = str2.length;

        // Initialize matrix
        for (let i = 0; i <= len1; i++) {
            matrix[i] = [i];
        }
        for (let j = 0; j <= len2; j++) {
            matrix[0][j] = j;
        }

        // Fill matrix
        for (let i = 1; i <= len1; i++) {
            for (let j = 1; j <= len2; j++) {
                if (str1[i - 1] === str2[j - 1]) {
                    matrix[i][j] = matrix[i - 1][j - 1];
                } else {
                    matrix[i][j] = Math.min(
                        matrix[i - 1][j] + 1,     // deletion
                        matrix[i][j - 1] + 1,     // insertion
                        matrix[i - 1][j - 1] + 1  // substitution
                    );
                }
            }
        }

        return matrix[len1][len2];
    }

    /**
     * Find the best matching command using fuzzy matching
     * @param {string} input - Input command
     * @param {Array<string>} availableCommands - Available commands to match against
     * @returns {Object} - Match result with command and confidence
     */
    findBestMatch(input, availableCommands) {
        const normalized = input.toLowerCase().trim();
        
        // First try exact match
        if (availableCommands.includes(normalized)) {
            return {
                command: normalized,
                confidence: 1.0,
                isExact: true
            };
        }

        // Try alias resolution
        const resolved = this.resolveAlias(normalized);
        if (resolved !== normalized && availableCommands.includes(resolved)) {
            return {
                command: resolved,
                confidence: 0.9,
                isAlias: true
            };
        }

        // Fuzzy matching for typos
        let bestMatch = null;
        let bestDistance = Infinity;
        let bestCommand = null;

        for (const command of availableCommands) {
            const distance = this.calculateEditDistance(normalized, command);
            
            if (distance < bestDistance && distance <= this.maxEditDistance) {
                bestDistance = distance;
                bestCommand = command;
                bestMatch = {
                    command: command,
                    confidence: 1 - (distance / Math.max(normalized.length, command.length)),
                    editDistance: distance,
                    isFuzzy: true
                };
            }
        }

        return bestMatch;
    }

    /**
     * Get suggestions for a command that wasn't found
     * @param {string} input - Input command
     * @param {Array<string>} availableCommands - Available commands
     * @returns {Array<string>} - Array of suggested commands
     */
    getSuggestions(input, availableCommands) {
        const normalized = input.toLowerCase().trim();
        const suggestions = [];

        // Find commands with similar starting letters
        const startsWith = availableCommands.filter(cmd => 
            cmd.startsWith(normalized.charAt(0)) && 
            this.calculateEditDistance(normalized, cmd) <= this.maxEditDistance
        );

        // Find commands with low edit distance
        const fuzzyMatches = availableCommands
            .map(cmd => ({
                command: cmd,
                distance: this.calculateEditDistance(normalized, cmd)
            }))
            .filter(match => match.distance <= this.maxEditDistance)
            .sort((a, b) => a.distance - b.distance)
            .slice(0, 3)
            .map(match => match.command);

        // Combine and deduplicate
        const combined = [...new Set([...startsWith, ...fuzzyMatches])];
        return combined.slice(0, 5); // Return top 5 suggestions
    }

    /**
     * Add a new alias
     * @param {string} alias - Alias to add
     * @param {string} command - Command the alias points to
     */
    addAlias(alias, command) {
        this.aliases.set(alias.toLowerCase(), command.toLowerCase());
    }

    /**
     * Get all aliases
     * @returns {Map} - Map of all aliases
     */
    getAllAliases() {
        return new Map(this.aliases);
    }
}
