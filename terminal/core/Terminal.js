/**
 * Main Terminal class that orchestrates all terminal functionality
 * Enhanced with command history, tab completion, and improved navigation
 */

import { UIManager } from './UIManager.js';
import { TypeWriter } from './TypeWriter.js';
import { CommandRouter } from '../handlers/CommandRouter.js';
import { CommandHistory } from './CommandHistory.js';
import { TabCompletion } from './TabCompletion.js';
import { APP_CONFIG, TERMINAL_CONFIG, UI_ELEMENTS } from '../constants/appConfig.js';

export class Terminal {
    constructor() {
        this.uiManager = new UIManager();
        this.typeWriter = new TypeWriter();
        this.commandRouter = new CommandRouter();
        this.commandHistory = new CommandHistory();
        this.tabCompletion = new TabCompletion();

        this.initialize();
    }

    initialize() {
        this.setupEventListeners();
        this.uiManager.setBackgroundColor();
        this.uiManager.setAppVersion(APP_CONFIG.VERSION);
        this.startIntroSequence();
    }

    setupEventListeners() {
        const inputBlock = document.getElementById(UI_ELEMENTS.CODE_INPUT_FIELD);

        // Enhanced keyboard event listener with history and tab completion
        inputBlock.addEventListener("keydown", (event) => {
            switch (event.key) {
                case 'Enter':
                    event.preventDefault();
                    const command = inputBlock.value.trim();
                    if (command) {
                        this.commandHistory.addCommand(command);
                        this.executeCommand(command);
                    }
                    break;

                case 'ArrowUp':
                    event.preventDefault();
                    this.handleHistoryNavigation('up', inputBlock);
                    break;

                case 'ArrowDown':
                    event.preventDefault();
                    this.handleHistoryNavigation('down', inputBlock);
                    break;

                case 'Tab':
                    event.preventDefault();
                    this.handleTabCompletion(inputBlock);
                    break;

                default:
                    // Reset history navigation when typing
                    if (event.key.length === 1 || event.key === 'Backspace' || event.key === 'Delete') {
                        this.commandHistory.resetNavigation();
                    }
                    break;
            }
        });

        // Keep the original keyup listener for backward compatibility (but don't duplicate command execution)
        inputBlock.addEventListener("keyup", (event) => {
            // This is now handled by keydown event listener above
            // Keeping this for any edge cases but preventing duplicate execution
        });

        // Touch event listeners for mobile support
        this.setupTouchEventListeners(inputBlock);

        // Global touch event to handle terminal interaction
        this.setupGlobalTouchEvents();
    }

    setupTouchEventListeners(inputBlock) {
        // Handle touch on input field for better mobile UX
        inputBlock.addEventListener("touchstart", (event) => {
            // Ensure input field gets focus on touch
            setTimeout(() => {
                inputBlock.focus();
            }, 100);
        });

        // Handle virtual keyboard submit on mobile
        inputBlock.addEventListener("input", (event) => {
            // Check if user pressed enter on virtual keyboard
            if (event.inputType === 'insertLineBreak' ||
                (event.data && event.data.includes('\n'))) {
                event.preventDefault();
                const command = inputBlock.value.replace('\n', '').trim();
                if (command) {
                    this.commandHistory.addCommand(command);
                    this.executeCommand(command);
                }
            }
        });

        // Handle form submission for mobile keyboards
        const form = inputBlock.closest('form');
        if (!form) {
            // Create a virtual form wrapper for better mobile keyboard handling
            const virtualForm = document.createElement('form');
            virtualForm.style.display = 'contents';
            inputBlock.parentNode.insertBefore(virtualForm, inputBlock);
            virtualForm.appendChild(inputBlock);

            virtualForm.addEventListener('submit', (event) => {
                event.preventDefault();
                const command = inputBlock.value.trim();
                if (command) {
                    this.commandHistory.addCommand(command);
                    this.executeCommand(command);
                }
            });
        }
    }

    setupGlobalTouchEvents() {
        // Handle touch events on the terminal area for better mobile interaction
        const content = document.querySelector('.content');
        if (content) {
            content.addEventListener('touchstart', (event) => {
                // Prevent default touch behavior that might interfere with scrolling
                if (event.target.tagName !== 'INPUT') {
                    // Focus input field when touching terminal area
                    const inputField = document.getElementById(UI_ELEMENTS.CODE_INPUT_FIELD);
                    if (inputField && inputField.style.display !== 'none') {
                        setTimeout(() => {
                            inputField.focus();
                        }, 100);
                    }
                }
            });
        }
    }

    /**
     * Handle command history navigation
     * @param {string} direction - 'up' or 'down'
     * @param {HTMLElement} inputField - Input field element
     */
    handleHistoryNavigation(direction, inputField) {
        let command = null;

        if (direction === 'up') {
            command = this.commandHistory.getPreviousCommand(inputField.value);
        } else if (direction === 'down') {
            command = this.commandHistory.getNextCommand();
        }

        if (command !== null) {
            inputField.value = command;
            // Move cursor to end
            setTimeout(() => {
                inputField.setSelectionRange(inputField.value.length, inputField.value.length);
            }, 0);
        }
    }

    /**
     * Handle tab completion
     * @param {HTMLElement} inputField - Input field element
     */
    handleTabCompletion(inputField) {
        const result = this.tabCompletion.handleTabCompletion(inputField.value);

        if (result.newInput !== inputField.value) {
            inputField.value = result.newInput;
            // Move cursor to end
            setTimeout(() => {
                inputField.setSelectionRange(inputField.value.length, inputField.value.length);
            }, 0);
        }

        // Show suggestions if there are multiple matches
        if (result.suggestions) {
            this.showTabCompletionSuggestions(result.suggestions);
        }
    }

    /**
     * Show tab completion suggestions
     * @param {string} suggestions - Formatted suggestions string
     */
    showTabCompletionSuggestions(suggestions) {
        // Create a temporary element to show suggestions
        const suggestionElement = document.createElement('div');
        suggestionElement.className = 'tab-suggestions';
        suggestionElement.style.cssText = `
            color: #888;
            font-size: 0.9em;
            margin: 5px 0;
            padding: 5px;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 3px;
        `;
        suggestionElement.textContent = suggestions;

        // Insert after the current input strip
        const inputStrip = document.getElementById(UI_ELEMENTS.INPUT_COMMAND_STRIP);
        if (inputStrip && inputStrip.parentNode) {
            inputStrip.parentNode.insertBefore(suggestionElement, inputStrip.nextSibling);

            // Remove after 3 seconds
            setTimeout(() => {
                if (suggestionElement.parentNode) {
                    suggestionElement.parentNode.removeChild(suggestionElement);
                }
            }, 3000);
        }
    }

    startIntroSequence() {
        setTimeout(() => {
            const getStartedNode = this.typeWriter.prepareNodeForTyping(UI_ELEMENTS.GET_STARTED_NODE);
            this.typeWriter.printCharByChar(
                getStartedNode, 
                TERMINAL_CONFIG.INTRO_TYPING_SPEED,
                '',
                (node, cmd) => this.onIntroTypingComplete(node, cmd)
            );
        }, 2000);
    }

    onIntroTypingComplete(node, cmd) {
        this.uiManager.appendInputStrip(
            node,
            TERMINAL_CONFIG.INPUT_APPEND_DELAY,
            cmd,
            this.typeWriter.cursor,
            true  // isInitial = true for the intro sequence
        );
    }

    /**
     * Execute a command
     * @param {string} cmd - Command to execute
     */
    executeCommand(cmd = 'help') {
        const normalizedCmd = cmd.toLowerCase().trim();

        // Switch to new section
        this.uiManager.switchToNewSection();

        // Route command and get result with enhanced features
        const routeResult = this.commandRouter.route(normalizedCmd);
        const { resultText, handler, command, originalCommand, wasAlias, wasFuzzyMatch } = routeResult;

        // Update UI with executed command (show original if it was an alias/fuzzy match)
        const displayCommand = originalCommand || command;
        this.uiManager.updateExecutedCommandPara(displayCommand);

        // Add context information for aliases and fuzzy matches
        let contextualResultText = resultText;
        if (wasAlias && originalCommand !== command) {
            contextualResultText = `Alias '${originalCommand}' → '${command}'\n\n${resultText}`;
        }

        // Display result with typing animation
        this.uiManager.displayResult(
            contextualResultText,
            command,
            (node, cmd) => this.onResultTypingComplete(node, cmd, handler)
        );
    }

    onResultTypingComplete(node, cmd, handler) {
        // Start typing animation
        this.typeWriter.printCharByChar(
            node,
            TERMINAL_CONFIG.FAST_TYPING_SPEED,
            cmd,
            (node, cmd) => this.onCommandComplete(node, cmd, handler)
        );
    }

    onCommandComplete(node, cmd, handler) {
        // Perform any special actions for the command
        handler.performAction(cmd);
        
        // Append input strip for next command
        this.uiManager.appendInputStrip(
            node,
            TERMINAL_CONFIG.INPUT_APPEND_DELAY,
            cmd,
            this.typeWriter.cursor
        );
    }
}
