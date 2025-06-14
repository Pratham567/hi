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
        inputBlock.addEventListener("keyup", (event) => {
            event.preventDefault();
            if (event.keyCode === 13) { // Enter key
                this.executeCommand(inputBlock.value);
            }
        });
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
