/**
 * AccessibilityManager - Handles accessibility features and keyboard navigation
 * Phase 4 Enhancement: Performance & Accessibility
 */

import { UI_ELEMENTS } from '../constants/appConfig.js';

export class AccessibilityManager {
    constructor() {
        this.focusableElements = [];
        this.currentFocusIndex = -1;
        this.keyboardShortcuts = new Map();
        this.setupKeyboardShortcuts();
        this.setupFocusManagement();
        this.setupScreenReaderSupport();
    }

    /**
     * Setup keyboard shortcuts
     */
    setupKeyboardShortcuts() {
        // Define keyboard shortcuts
        this.keyboardShortcuts.set('ctrl+?', () => this.showKeyboardShortcuts());
        this.keyboardShortcuts.set('ctrl+l', () => this.clearTerminal());
        this.keyboardShortcuts.set('escape', () => this.cancelCurrentOperation());
        this.keyboardShortcuts.set('ctrl+h', () => this.showHelp());
        this.keyboardShortcuts.set('alt+1', () => this.focusInput());
        this.keyboardShortcuts.set('alt+s', () => this.activateSkipLink());

        // Setup global keyboard listener
        document.addEventListener('keydown', (event) => {
            this.handleGlobalKeydown(event);
        });
    }

    /**
     * Handle global keydown events
     * @param {KeyboardEvent} event - Keyboard event
     */
    handleGlobalKeydown(event) {
        const key = this.getKeyboardShortcut(event);
        
        if (this.keyboardShortcuts.has(key)) {
            event.preventDefault();
            this.keyboardShortcuts.get(key)();
            return;
        }

        // Handle focus navigation
        if (event.key === 'Tab') {
            this.handleTabNavigation(event);
        }
    }

    /**
     * Get keyboard shortcut string from event
     * @param {KeyboardEvent} event - Keyboard event
     * @returns {string} - Shortcut string
     */
    getKeyboardShortcut(event) {
        const parts = [];
        
        if (event.ctrlKey) parts.push('ctrl');
        if (event.altKey) parts.push('alt');
        if (event.shiftKey) parts.push('shift');
        if (event.metaKey) parts.push('meta');
        
        parts.push(event.key.toLowerCase());
        
        return parts.join('+');
    }

    /**
     * Setup focus management
     */
    setupFocusManagement() {
        this.updateFocusableElements();
        
        // Update focusable elements when DOM changes
        const observer = new MutationObserver(() => {
            this.updateFocusableElements();
        });
        
        observer.observe(document.body, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ['tabindex', 'disabled', 'aria-hidden']
        });
    }

    /**
     * Update list of focusable elements
     */
    updateFocusableElements() {
        const focusableSelectors = [
            'input:not([disabled]):not([aria-hidden="true"])',
            'button:not([disabled]):not([aria-hidden="true"])',
            '[role="button"]:not([disabled]):not([aria-hidden="true"])',
            'a[href]:not([aria-hidden="true"])',
            '[tabindex]:not([tabindex="-1"]):not([aria-hidden="true"])'
        ];
        
        this.focusableElements = Array.from(
            document.querySelectorAll(focusableSelectors.join(', '))
        ).filter(el => {
            return el.offsetParent !== null && // Element is visible
                   !el.hasAttribute('disabled') &&
                   el.getAttribute('aria-hidden') !== 'true';
        });
    }

    /**
     * Handle tab navigation
     * @param {KeyboardEvent} event - Keyboard event
     */
    handleTabNavigation(event) {
        // Allow terminal tab completion when input field is focused
        const inputField = document.getElementById(UI_ELEMENTS.CODE_INPUT_FIELD);
        if (inputField && document.activeElement === inputField &&
            inputField.style.display !== 'none' && !event.shiftKey) {
            // Let the terminal handle tab completion
            return;
        }

        if (this.focusableElements.length === 0) return;

        const activeElement = document.activeElement;
        const currentIndex = this.focusableElements.indexOf(activeElement);

        let nextIndex;
        if (event.shiftKey) {
            // Shift+Tab - go backwards
            nextIndex = currentIndex <= 0 ? this.focusableElements.length - 1 : currentIndex - 1;
        } else {
            // Tab - go forwards
            nextIndex = currentIndex >= this.focusableElements.length - 1 ? 0 : currentIndex + 1;
        }

        if (nextIndex >= 0 && nextIndex < this.focusableElements.length) {
            event.preventDefault();
            this.focusableElements[nextIndex].focus();
            this.currentFocusIndex = nextIndex;
        }
    }

    /**
     * Setup screen reader support
     */
    setupScreenReaderSupport() {
        // Create live region for announcements
        this.createLiveRegion();
        
        // Setup ARIA labels for dynamic content
        this.setupDynamicAriaLabels();
        
        // Monitor command execution for screen reader announcements
        this.setupCommandAnnouncements();
    }

    /**
     * Create live region for screen reader announcements
     */
    createLiveRegion() {
        if (!document.getElementById('sr-live-region')) {
            const liveRegion = document.createElement('div');
            liveRegion.id = 'sr-live-region';
            liveRegion.setAttribute('aria-live', 'polite');
            liveRegion.setAttribute('aria-atomic', 'true');
            liveRegion.className = 'sr-only';
            document.body.appendChild(liveRegion);
        }
    }

    /**
     * Announce message to screen readers
     * @param {string} message - Message to announce
     * @param {string} priority - Priority level ('polite' or 'assertive')
     */
    announceToScreenReader(message, priority = 'polite') {
        const liveRegion = document.getElementById('sr-live-region');
        if (liveRegion) {
            liveRegion.setAttribute('aria-live', priority);
            liveRegion.textContent = message;
            
            // Clear after announcement
            setTimeout(() => {
                liveRegion.textContent = '';
            }, 1000);
        }
    }

    /**
     * Setup dynamic ARIA labels
     */
    setupDynamicAriaLabels() {
        // Update input field label based on context
        const inputField = document.getElementById(UI_ELEMENTS.CODE_INPUT_FIELD);
        if (inputField) {
            this.updateInputFieldLabel(inputField);
        }
    }

    /**
     * Update input field ARIA label based on context
     * @param {HTMLElement} inputField - Input field element
     */
    updateInputFieldLabel(inputField) {
        const baseLabel = 'Terminal command input';
        const helpText = 'Type commands like help, about, projects. Use arrow keys for history, tab for completion.';
        
        inputField.setAttribute('aria-label', baseLabel);
        inputField.setAttribute('aria-describedby', 'command-help');
        
        // Update help text
        let helpElement = document.getElementById('command-help');
        if (!helpElement) {
            helpElement = document.createElement('div');
            helpElement.id = 'command-help';
            helpElement.className = 'sr-only';
            inputField.parentNode.appendChild(helpElement);
        }
        helpElement.textContent = helpText;
    }

    /**
     * Setup command execution announcements
     */
    setupCommandAnnouncements() {
        // This will be called by the Terminal class when commands are executed
        this.commandExecutionCallback = (command, result) => {
            const message = `Command ${command} executed. ${result ? 'Result displayed.' : 'No result.'}`;
            this.announceToScreenReader(message);
        };
    }

    /**
     * Show keyboard shortcuts dialog
     */
    showKeyboardShortcuts() {
        const dialog = document.getElementById('keyboardShortcuts');
        if (dialog) {
            dialog.style.display = 'block';
            dialog.setAttribute('aria-hidden', 'false');
            
            // Focus the close button
            const closeButton = dialog.querySelector('#closeShortcuts');
            if (closeButton) {
                closeButton.focus();

                // Setup close functionality for click
                closeButton.onclick = () => this.hideKeyboardShortcuts();

                // Setup close functionality for keyboard
                closeButton.onkeydown = (event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        this.hideKeyboardShortcuts();
                    }
                };
            }
            
            // Close on Escape
            const escapeHandler = (event) => {
                if (event.key === 'Escape') {
                    this.hideKeyboardShortcuts();
                    document.removeEventListener('keydown', escapeHandler);
                }
            };
            document.addEventListener('keydown', escapeHandler);
            
            this.announceToScreenReader('Keyboard shortcuts dialog opened');
        }
    }

    /**
     * Hide keyboard shortcuts dialog
     */
    hideKeyboardShortcuts() {
        const dialog = document.getElementById('keyboardShortcuts');
        if (dialog) {
            dialog.style.display = 'none';
            dialog.setAttribute('aria-hidden', 'true');
            
            // Return focus to input field
            this.focusInput();
            
            this.announceToScreenReader('Keyboard shortcuts dialog closed');
        }
    }

    /**
     * Clear terminal (accessibility-friendly)
     */
    clearTerminal() {
        // This would be implemented by the Terminal class
        this.announceToScreenReader('Terminal cleared');
    }

    /**
     * Cancel current operation
     */
    cancelCurrentOperation() {
        // Hide any open dialogs
        this.hideKeyboardShortcuts();
        
        // Hide error displays
        const errorDisplay = document.getElementById('errorDisplay');
        if (errorDisplay && errorDisplay.style.display !== 'none') {
            errorDisplay.style.display = 'none';
            this.announceToScreenReader('Operation cancelled');
        }
        
        // Focus input field
        this.focusInput();
    }

    /**
     * Show help command
     */
    showHelp() {
        const inputField = document.getElementById(UI_ELEMENTS.CODE_INPUT_FIELD);
        if (inputField) {
            inputField.value = 'help';
            inputField.focus();
            
            // Trigger enter key event
            const enterEvent = new KeyboardEvent('keydown', {
                key: 'Enter',
                code: 'Enter',
                keyCode: 13
            });
            inputField.dispatchEvent(enterEvent);
        }
    }

    /**
     * Focus the input field
     */
    focusInput() {
        const inputField = document.getElementById(UI_ELEMENTS.CODE_INPUT_FIELD);
        if (inputField) {
            inputField.focus();
            this.announceToScreenReader('Input field focused');
        }
    }

    /**
     * Activate skip link (alternative to tab navigation)
     */
    activateSkipLink() {
        const skipLink = document.getElementById('skip-link');
        if (skipLink) {
            // Show and make focusable
            skipLink.classList.add('activated');
            skipLink.tabIndex = 0;
            skipLink.focus();
            this.announceToScreenReader('Skip link activated. Press Enter to skip to main terminal.');

            // Add event listeners for interaction
            const handleSkipLinkActivation = (event) => {
                if (event.type === 'click' ||
                    (event.type === 'keydown' && (event.key === 'Enter' || event.key === ' '))) {
                    event.preventDefault();
                    this.skipToMainTerminal();
                    this.deactivateSkipLink();
                }
            };

            skipLink.addEventListener('click', handleSkipLinkActivation);
            skipLink.addEventListener('keydown', handleSkipLinkActivation);

            // Store cleanup function
            skipLink._skipLinkCleanup = () => {
                skipLink.removeEventListener('click', handleSkipLinkActivation);
                skipLink.removeEventListener('keydown', handleSkipLinkActivation);
            };

            // Hide again after use
            setTimeout(() => {
                this.deactivateSkipLink();
            }, 5000);
        }
    }

    /**
     * Deactivate skip link and clean up
     */
    deactivateSkipLink() {
        const skipLink = document.getElementById('skip-link');
        if (skipLink) {
            skipLink.classList.remove('activated');
            skipLink.tabIndex = -1;

            // Clean up event listeners
            if (skipLink._skipLinkCleanup) {
                skipLink._skipLinkCleanup();
                delete skipLink._skipLinkCleanup;
            }
        }
    }

    /**
     * Skip to main terminal and focus input
     */
    skipToMainTerminal() {
        const mainTerminal = document.getElementById('main-terminal');
        const inputField = document.getElementById(UI_ELEMENTS.CODE_INPUT_FIELD);

        if (mainTerminal && inputField) {
            // Focus the input field instead of the main terminal container
            inputField.focus();
            this.announceToScreenReader('Skipped to main terminal. Input field is now focused.');
        }
    }

    /**
     * Set focus trap for modal dialogs
     * @param {HTMLElement} container - Container element to trap focus within
     */
    setFocusTrap(container) {
        const focusableElements = container.querySelectorAll(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        
        if (focusableElements.length === 0) return;
        
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        
        const trapHandler = (event) => {
            if (event.key === 'Tab') {
                if (event.shiftKey) {
                    if (document.activeElement === firstElement) {
                        event.preventDefault();
                        lastElement.focus();
                    }
                } else {
                    if (document.activeElement === lastElement) {
                        event.preventDefault();
                        firstElement.focus();
                    }
                }
            }
        };
        
        container.addEventListener('keydown', trapHandler);
        firstElement.focus();
        
        return () => {
            container.removeEventListener('keydown', trapHandler);
        };
    }

    /**
     * Get accessibility status
     * @returns {Object} - Accessibility status information
     */
    getAccessibilityStatus() {
        return {
            focusableElementsCount: this.focusableElements.length,
            currentFocusIndex: this.currentFocusIndex,
            keyboardShortcutsCount: this.keyboardShortcuts.size,
            hasLiveRegion: !!document.getElementById('sr-live-region'),
            reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
            highContrast: window.matchMedia('(prefers-contrast: high)').matches
        };
    }
}
