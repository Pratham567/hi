/**
 * Main Terminal class that orchestrates all terminal functionality
 */

import { UIManager } from './UIManager.js';
import { TypeWriter } from './TypeWriter.js';
import { CommandRouter } from '../handlers/CommandRouter.js';
import { APP_CONFIG, TERMINAL_CONFIG, UI_ELEMENTS } from '../constants/appConfig.js';

export class Terminal {
    constructor() {
        this.uiManager = new UIManager();
        this.typeWriter = new TypeWriter();
        this.commandRouter = new CommandRouter();
        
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

        // Keyboard event listener
        inputBlock.addEventListener("keyup", (event) => {
            event.preventDefault();
            if (event.keyCode === 13) { // Enter key
                this.executeCommand(inputBlock.value);
            }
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
                this.executeCommand(inputBlock.value.replace('\n', ''));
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
                this.executeCommand(inputBlock.value);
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
            this.typeWriter.cursor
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
        
        // Route command and get result
        const { resultText, handler, command } = this.commandRouter.route(normalizedCmd);
        
        // Update UI with executed command
        this.uiManager.updateExecutedCommandPara(command);
        
        // Display result with typing animation
        this.uiManager.displayResult(
            resultText, 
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
