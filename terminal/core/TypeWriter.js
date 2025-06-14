/**
 * TypeWriter class handles typing animation effects
 */

import { TERMINAL_CONFIG } from '../constants/appConfig.js';

export class TypeWriter {
    constructor() {
        this.cursor = this.createCursor();
    }

    createCursor() {
        const cursor = document.createElement('span');
        cursor.innerHTML = '_';
        cursor.className = 'cursor blink';
        return cursor;
    }

    /**
     * Prints content character by character with blinking cursor
     * @param {HTMLElement} node - The node to type into
     * @param {number} charPrintWaitTime - Delay between characters
     * @param {string} cmd - Command being executed
     * @param {Function} onComplete - Callback when typing is complete
     */
    printCharByChar(node, charPrintWaitTime = TERMINAL_CONFIG.DEFAULT_TYPING_SPEED, cmd = '', onComplete = null) {
        this.cursor.className = 'cursor blink';
        node.parentNode.appendChild(this.cursor);

        let itrIndex = 0;
        const interval = setInterval(() => {
            if (!node || itrIndex === (node._saved.length + 1)) {
                clearInterval(interval);
                return;
            }

            node.textContent = node._saved.slice(0, itrIndex);

            if (itrIndex === node._saved.length) {
                this.cursor.className = 'cursor blink';
                if (onComplete) {
                    onComplete(node, cmd);
                }
            } else {
                node.parentNode.appendChild(this.cursor);
                this.cursor.className = 'cursor';
            }
            itrIndex++;
        }, charPrintWaitTime);
    }

    /**
     * Prepares a node for typing by setting up the saved content
     * @param {string} nodeId - ID of the node to prepare
     * @returns {HTMLElement} - The prepared node
     */
    prepareNodeForTyping(nodeId) {
        const p = document.getElementById(nodeId);
        const node = p.childNodes[p.childNodes.length - 1];
        // Replace multiple spaces with a single space
        node._saved = node.textContent.replace(/ {2,}/g, ' ').trim();
        node.textContent = '';
        return node;
    }

    /**
     * Sets up content for typing animation
     * @param {HTMLElement} node - The node to set up
     * @param {string} content - The content to type
     */
    setupTypingContent(node, content) {
        node._saved = content.replace(/ {2,}/g, ' ').trim();
        node.textContent = '';
    }
}
