/**
 * UIManager handles all DOM manipulation and UI updates
 */

import { UI_ELEMENTS, TERMINAL_CONFIG } from '../constants/appConfig.js';

export class UIManager {
    constructor() {
        this.initializeElements();
        this.setupNewSection();
    }

    initializeElements() {
        this.resultPara = document.getElementById(UI_ELEMENTS.RESULT_PARA);
        this.executedCommandPara = document.getElementById(UI_ELEMENTS.EXECUTED_COMMAND_PARA);
        this.inputCommandStrip = document.getElementById(UI_ELEMENTS.INPUT_COMMAND_STRIP);
        this.inputBlock = document.getElementById(UI_ELEMENTS.CODE_INPUT_FIELD);
        this.initialSection = document.getElementById(UI_ELEMENTS.INITIAL_SECTION);
    }

    setupNewSection() {
        this.newSection = document.createElement('section');
        this.newSection.id = 'newSection';
        this.newSection.className = 'container';
        this.newSection.style.display = 'none';
        
        // Add newSection as a sibling of initialSection
        this.initialSection.parentNode.appendChild(this.newSection);
    }

    /**
     * Sets the app version in the terminal header
     * @param {string} version - Version string to display
     */
    setAppVersion(version) {
        // Set version in the header top-right
        const headerVersionElement = document.getElementById(UI_ELEMENTS.HEADER_VERSION);
        if (headerVersionElement) {
            headerVersionElement.textContent = `v${version}`;
        }

        // Set clean cat command without version in terminal content
        const terminalHeadVersionChild = this.getLastTextChildNode(
            document.getElementById(UI_ELEMENTS.TERMINAL_HEAD)
        );
        const terminalHeaderString = ` cat ./about.txt`;
        terminalHeadVersionChild.textContent = terminalHeaderString;
    }

    /**
     * Highlights the input field and moves focus to it
     * Enhanced for mobile compatibility
     */
    highlightCodeInputField() {
        // Use setTimeout to ensure proper focus on mobile devices
        setTimeout(() => {
            this.inputBlock.focus();

            // On mobile, selecting text might not work as expected
            // So we'll try both select and setSelectionRange
            try {
                this.inputBlock.select();
            } catch (e) {
                // Fallback for mobile devices
                this.inputBlock.setSelectionRange(0, this.inputBlock.value.length);
            }

            // Scroll input into view on mobile
            this.inputBlock.scrollIntoView({
                behavior: 'smooth',
                block: 'center'
            });
        }, 100);
    }

    /**
     * Sets a random background gradient
     */
    setBackgroundColor() {
        const angle = Math.round(Math.random() * 30) + 10;
        const hue = Math.round(Math.random() * 255);
        const colorA = `HSL(${hue}, 80%, 70%)`;
        const colorB = `HSL(${hue - 255 / 2}, 80%, 70%)`;
        document.body.style.background = `linear-gradient(${angle}deg, ${colorA}, ${colorB})`;
    }

    /**
     * Clears all child nodes of a given node
     * @param {HTMLElement} inputNode - Node to clear
     */
    clearAllChildNodes(inputNode) {
        let child = inputNode.lastElementChild;
        while (child) {
            inputNode.removeChild(child);
            child = inputNode.lastElementChild;
        }
    }

    /**
     * Gets the last text child node of a parent
     * @param {HTMLElement} parentNode - Parent node
     * @returns {Node} - Last text child node
     */
    getLastTextChildNode(parentNode) {
        return parentNode.childNodes[parentNode.childNodes.length - 1];
    }

    /**
     * Updates the executed command paragraph
     * @param {string} cmd - Command that was executed
     */
    updateExecutedCommandPara(cmd) {
        const rcmd = `Executed Command: ${cmd}`;
        const lastEl = this.getLastTextChildNode(this.executedCommandPara);
        lastEl.textContent = rcmd;

        // Add accessibility attributes to the parent element (since lastEl is a text node)
        this.executedCommandPara.setAttribute('aria-label', `Executed command: ${cmd}`);
    }

    /**
     * Displays the result of a command
     * @param {string} resultText - Text to display
     * @param {string} cmd - Command being executed
     * @param {Function} onTypingComplete - Callback when typing is complete
     */
    displayResult(resultText, cmd, onTypingComplete) {
        // Clear inputCommandStrip from resultPara if present
        if (this.resultPara.contains(this.inputCommandStrip)) {
            this.resultPara.removeChild(this.inputCommandStrip);
        }

        this.newSection.appendChild(this.executedCommandPara);
        this.newSection.appendChild(this.resultPara);

        // Display executedCommandPara and resultPara, and make them accessible to screen readers
        this.executedCommandPara.style.display = 'block';
        this.executedCommandPara.removeAttribute('aria-hidden');

        this.resultPara.style.display = 'block';
        this.resultPara.removeAttribute('aria-hidden');

        const lastElementOfResultPara = this.resultPara.querySelector('.result-content') || this.getLastTextChildNode(this.resultPara);
        lastElementOfResultPara._saved = resultText.replace(/ {2,}/g, ' ').trim();
        lastElementOfResultPara.textContent = '';

        // Trigger typing animation
        if (onTypingComplete) {
            onTypingComplete(lastElementOfResultPara, cmd);
        }
    }

    /**
     * Switches from initial section to new section
     */
    switchToNewSection() {
        this.initialSection.style.display = 'none';
        this.newSection.style.display = 'block';
        this.clearAllChildNodes(this.newSection);
    }

    /**
     * Appends input strip after a delay
     * @param {HTMLElement} node - Node to append after
     * @param {number} delay - Delay in milliseconds
     * @param {string} cmd - Command being executed
     * @param {HTMLElement} cursor - Cursor element
     * @param {boolean} isInitial - Whether this is the initial input strip
     */
    appendInputStrip(node, delay, cmd, cursor, isInitial = false) {
        setTimeout(() => {
            cursor.className = 'cursor blink';
            this.inputBlock.appendChild(cursor);
            node.parentNode.appendChild(this.inputCommandStrip);
            this.inputCommandStrip.style.display = "block";
            this.inputCommandStrip.removeAttribute('aria-hidden');

            // Pre-fill 'help' only on initial load, otherwise clear for command history
            if (isInitial) {
                this.inputBlock.value = 'help';
            } else if (cmd && cmd.includes('random')) {
                this.inputBlock.value = 'random';
            } else {
                this.inputBlock.value = '';
            }

            this.highlightCodeInputField();
        }, delay);
    }

    /**
     * Clear all terminal sections (for terminal clear functionality)
     */
    clearAllSections() {
        // Hide all dynamic sections and mark as hidden for screen readers
        this.executedCommandPara.style.display = 'none';
        this.executedCommandPara.setAttribute('aria-hidden', 'true');

        this.resultPara.style.display = 'none';
        this.resultPara.setAttribute('aria-hidden', 'true');

        this.inputCommandStrip.style.display = 'none';
        this.inputCommandStrip.setAttribute('aria-hidden', 'true');

        // Clear content
        this.clearAllChildNodes(this.newSection);

        // Reset to initial state
        this.setupNewSection();

        // Show initial section
        this.initialSection.style.display = 'block';
    }
}
