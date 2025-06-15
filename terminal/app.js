/**
 * Terminal Application - Main Entry Point
 *
 * Phase 1 Enhancements: Code Structure & Modularity
 * - Extracted constants to separate modules
 * - Created command handler classes for different command types
 * - Implemented proper module system with ES6 imports/exports
 * - Modularized code for better maintainability
 *
 * Phase 2 Enhancements: Mobile Responsiveness
 * - Responsive design for all screen sizes
 * - Touch event handlers for mobile interaction
 * - Optimized layouts and font sizes
 *
 * Phase 3 Enhancements: Enhanced Functionality
 * - Command history with arrow key navigation
 * - Tab completion for commands
 * - Interactive projects navigation
 * - Command aliases and fuzzy matching
 *
 * Phase 4 Enhancements: Performance & Accessibility
 * - ARIA labels and semantic HTML
 * - Enhanced keyboard navigation with shortcuts
 * - Loading states and comprehensive error handling
 * - Performance optimizations and monitoring
 * - Accessibility compliance (WCAG 2.1 AA)
 *
 * Contribution guidelines:
 * - Update the app version in constants/appConfig.js
 * - If adding a new command, add it to the appropriate handler class
 * - Update help command description in HelpCommandHandler.js
 * - Ensure accessibility compliance for new features
 * - Test performance impact of new functionality
 */

import { Terminal } from './core/Terminal.js';

// Initialize the terminal application
document.addEventListener('DOMContentLoaded', () => {
    new Terminal();
});







