/**
 * CommandHistory manages command history storage and navigation
 * Supports up/down arrow navigation through previously executed commands
 */

export class CommandHistory {
    constructor(maxHistorySize = 50) {
        this.history = [];
        this.currentIndex = -1;
        this.maxHistorySize = maxHistorySize;
        this.tempCommand = ''; // Store current input when navigating history
    }

    /**
     * Add a command to history
     * @param {string} command - Command to add
     */
    addCommand(command) {
        const trimmedCommand = command.trim();

        // Don't add empty commands or duplicates of the last command
        if (!trimmedCommand || (this.history.length > 0 && this.history[this.history.length - 1] === trimmedCommand)) {
            return;
        }

        this.history.push(trimmedCommand);

        // Maintain max history size
        if (this.history.length > this.maxHistorySize) {
            this.history.shift();
        }

        // Reset index to end of history
        this.currentIndex = -1;
        this.tempCommand = '';
    }

    /**
     * Navigate to previous command in history
     * @param {string} currentInput - Current input field value
     * @returns {string|null} - Previous command or null if at beginning
     */
    getPreviousCommand(currentInput = '') {
        if (this.history.length === 0) {
            return null;
        }

        // If we're at the end of history, store current input
        if (this.currentIndex === -1) {
            this.tempCommand = currentInput;
            this.currentIndex = this.history.length - 1;
        } else if (this.currentIndex > 0) {
            this.currentIndex--;
        }

        return this.history[this.currentIndex];
    }

    /**
     * Navigate to next command in history
     * @returns {string|null} - Next command or current temp command if at end
     */
    getNextCommand() {
        if (this.history.length === 0 || this.currentIndex === -1) {
            return null;
        }

        this.currentIndex++;
        
        // If we've reached the end, return temp command and reset index
        if (this.currentIndex >= this.history.length) {
            this.currentIndex = -1;
            const temp = this.tempCommand;
            this.tempCommand = '';
            return temp;
        }

        return this.history[this.currentIndex];
    }

    /**
     * Reset navigation state
     */
    resetNavigation() {
        this.currentIndex = -1;
        this.tempCommand = '';
    }

    /**
     * Get all commands in history
     * @returns {Array<string>} - Array of commands
     */
    getAllCommands() {
        return [...this.history];
    }

    /**
     * Clear all history
     */
    clearHistory() {
        this.history = [];
        this.currentIndex = -1;
        this.tempCommand = '';
    }

    /**
     * Get history size
     * @returns {number} - Number of commands in history
     */
    getHistorySize() {
        return this.history.length;
    }
}
