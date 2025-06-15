/**
 * ErrorHandler - Manages error states, loading indicators, and retry mechanisms
 * Phase 4 Enhancement: Performance & Accessibility
 */

import { UI_ELEMENTS } from '../constants/appConfig.js';

export class ErrorHandler {
    constructor() {
        this.loadingIndicator = document.getElementById('loadingIndicator');
        this.errorDisplay = document.getElementById('errorDisplay');
        this.retryButton = this.errorDisplay?.querySelector('.error-retry');
        this.lastFailedCommand = null;
        this.retryCallback = null;
        
        this.setupEventListeners();
    }

    setupEventListeners() {
        if (this.retryButton) {
            // Handle click events
            this.retryButton.addEventListener('click', () => {
                this.handleRetry();
            });

            // Handle keyboard events for accessibility
            this.retryButton.addEventListener('keydown', (event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    this.handleRetry();
                }
            });
        }

        // Global error handler for unhandled errors
        window.addEventListener('error', (event) => {
            this.handleGlobalError(event.error);
        });

        // Handle unhandled promise rejections
        window.addEventListener('unhandledrejection', (event) => {
            this.handleGlobalError(event.reason);
        });
    }

    /**
     * Show loading indicator
     * @param {string} message - Loading message to display
     */
    showLoading(message = 'Processing command...') {
        if (this.loadingIndicator) {
            const loadingText = this.loadingIndicator.querySelector('.loading-text');
            if (loadingText) {
                loadingText.textContent = message;
            }
            this.loadingIndicator.style.display = 'flex';
            this.loadingIndicator.setAttribute('aria-hidden', 'false');
        }
    }

    /**
     * Hide loading indicator
     */
    hideLoading() {
        if (this.loadingIndicator) {
            this.loadingIndicator.style.display = 'none';
            this.loadingIndicator.setAttribute('aria-hidden', 'true');
        }
    }

    /**
     * Show error message with optional retry functionality
     * @param {string} message - Error message to display
     * @param {string} command - Command that failed (optional)
     * @param {Function} retryCallback - Function to call on retry (optional)
     */
    showError(message, command = null, retryCallback = null) {
        if (!this.errorDisplay) return;

        this.lastFailedCommand = command;
        this.retryCallback = retryCallback;

        const errorMessage = this.errorDisplay.querySelector('.error-message');
        if (errorMessage) {
            errorMessage.textContent = message;
        }

        // Show/hide retry button based on whether retry is available
        if (this.retryButton) {
            this.retryButton.style.display = retryCallback ? 'inline-block' : 'none';
        }

        this.errorDisplay.style.display = 'flex';
        this.errorDisplay.setAttribute('aria-hidden', 'false');

        // Auto-hide error after 10 seconds if no retry is available
        if (!retryCallback) {
            setTimeout(() => {
                this.hideError();
            }, 10000);
        }

        // Announce error to screen readers
        this.announceToScreenReader(`Error: ${message}`);
    }

    /**
     * Hide error display
     */
    hideError() {
        if (this.errorDisplay) {
            this.errorDisplay.style.display = 'none';
            this.errorDisplay.setAttribute('aria-hidden', 'true');
        }
    }

    /**
     * Handle retry button click
     */
    handleRetry() {
        this.hideError();
        
        if (this.retryCallback && typeof this.retryCallback === 'function') {
            try {
                this.retryCallback(this.lastFailedCommand);
            } catch (error) {
                this.showError('Retry failed: ' + error.message);
            }
        }
    }

    /**
     * Handle global errors
     * @param {Error} error - The error object
     */
    handleGlobalError(error) {
        console.error('Global error caught:', error);
        
        let message = 'An unexpected error occurred';
        if (error && error.message) {
            message = error.message;
        }

        this.showError(message);
    }

    /**
     * Wrap a function with error handling
     * @param {Function} fn - Function to wrap
     * @param {string} context - Context description for error messages
     * @returns {Function} - Wrapped function
     */
    wrapWithErrorHandling(fn, context = 'operation') {
        return async (...args) => {
            try {
                return await fn(...args);
            } catch (error) {
                console.error(`Error in ${context}:`, error);
                this.showError(`Failed to ${context}: ${error.message}`);
                throw error;
            }
        };
    }

    /**
     * Execute a command with loading and error handling
     * @param {Function} commandFn - Command function to execute
     * @param {string} loadingMessage - Loading message
     * @param {string} command - Command being executed
     * @returns {Promise} - Promise that resolves with command result
     */
    async executeWithHandling(commandFn, loadingMessage = 'Processing...', command = null) {
        this.hideError();
        this.showLoading(loadingMessage);

        try {
            const result = await commandFn();
            this.hideLoading();
            return result;
        } catch (error) {
            this.hideLoading();
            this.showError(
                error.message || 'Command execution failed',
                command,
                command ? () => this.executeWithHandling(commandFn, loadingMessage, command) : null
            );
            throw error;
        }
    }

    /**
     * Announce message to screen readers
     * @param {string} message - Message to announce
     */
    announceToScreenReader(message) {
        const announcement = document.createElement('div');
        announcement.setAttribute('aria-live', 'assertive');
        announcement.setAttribute('aria-atomic', 'true');
        announcement.className = 'sr-only';
        announcement.textContent = message;
        
        document.body.appendChild(announcement);
        
        // Remove after announcement
        setTimeout(() => {
            document.body.removeChild(announcement);
        }, 1000);
    }

    /**
     * Validate command input
     * @param {string} command - Command to validate
     * @returns {boolean} - Whether command is valid
     */
    validateCommand(command) {
        if (!command || typeof command !== 'string') {
            this.showError('Invalid command: Command must be a non-empty string');
            return false;
        }

        if (command.trim().length === 0) {
            this.showError('Invalid command: Command cannot be empty');
            return false;
        }

        if (command.length > 100) {
            this.showError('Invalid command: Command is too long (max 100 characters)');
            return false;
        }

        return true;
    }

    /**
     * Check if system is in a valid state for command execution
     * @returns {boolean} - Whether system is ready
     */
    isSystemReady() {
        // Check if essential DOM elements exist
        const inputField = document.getElementById(UI_ELEMENTS.CODE_INPUT_FIELD);
        const resultPara = document.getElementById(UI_ELEMENTS.RESULT_PARA);
        
        if (!inputField || !resultPara) {
            this.showError('System error: Essential components not found');
            return false;
        }

        return true;
    }
}
