/**
 * Terminal Application - Main Entry Point
 *
 * Phase 1 Enhancements: Code Structure & Modularity
 * - Extracted constants to separate modules
 * - Created command handler classes for different command types
 * - Implemented proper module system with ES6 imports/exports
 * - Modularized code for better maintainability
 *
 * Contribution guidelines:
 * - Update the app version in constants/appConfig.js
 * - If adding a new command, add it to the appropriate handler class
 * - Update help command description in HelpCommandHandler.js
 */

import { Terminal } from './core/Terminal.js';

// Initialize the terminal application
document.addEventListener('DOMContentLoaded', () => {
    new Terminal();
});







