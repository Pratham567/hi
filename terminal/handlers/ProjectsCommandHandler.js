/**
 * Handler for projects command with interactive navigation
 */

import { BaseCommandHandler } from './BaseCommandHandler.js';
import { COMMAND_GROUPS } from '../constants/commands.js';
import { PROJECTS_DATA } from '../constants/messages.js';

export class ProjectsCommandHandler extends BaseCommandHandler {
    constructor() {
        super();
        this.supportedCommands = [...COMMAND_GROUPS.SPECIAL];
        this.currentProjectIndex = 0;
        this.isNavigating = false;
    }

    canHandle(cmd) {
        return cmd === 'projects' || cmd === 'sama';
    }

    handle(cmd) {
        const greeting = this.getGreeting();
        
        if (cmd === 'projects') {
            return this.handleProjectsCommand(greeting);
        } else if (cmd === 'sama') {
            return this.handleSamaCommand(greeting);
        }
        
        return `${greeting}Command not recognized.`;
    }

    handleProjectsCommand(greeting) {
        this.isNavigating = true;
        this.currentProjectIndex = 0;

        const project = PROJECTS_DATA.projects[this.currentProjectIndex];
        const navigation = this.getNavigationInstructions();

        return `${greeting}${PROJECTS_DATA.intro}

${this.formatProject(project)}${navigation}`;
    }

    handleSamaCommand(greeting) {
        return `${greeting}${PROJECTS_DATA.samaResponse}`;
    }

    formatProject(project) {
        const techStackFormatted = project.techStack.length > 4
            ? project.techStack.slice(0, 4).join(', ') + ` (+${project.techStack.length - 4} more)`
            : project.techStack.join(', ');

        const highlights = project.highlights.map(highlight => `  - ${highlight}`).join('\n');

        return `📁 PROJECT: ${project.name}\n\n• Description: ${project.description}\n\n• Technology Stack: ${techStackFormatted}\n\n• Repository: ${project.link ? project.link : 'Private Repository'}\n\n• Status: ${project.status}\n\n• Key Highlights:\n${highlights}\n\n`;
    }

    getNavigationInstructions() {
        const total = PROJECTS_DATA.projects.length;
        const current = this.currentProjectIndex + 1;

        return `\n📊 PROJECT ${current} OF ${total}\n\nNavigation Commands:\n• 'next' or 'n' - Next project\n• 'prev' or 'p' - Previous project\n• 'list' or 'all' - Show all projects\n• 'exit' or 'q' - Return to terminal\n\n`;
    }

    handleNavigation(cmd) {
        if (!this.isNavigating) {
            return null;
        }

        const totalProjects = PROJECTS_DATA.projects.length;

        switch (cmd.toLowerCase()) {
            case 'next':
            case 'n':
                this.currentProjectIndex = (this.currentProjectIndex + 1) % totalProjects;
                return this.getCurrentProjectDisplay();
                
            case 'prev':
            case 'previous':
            case 'p':
                this.currentProjectIndex = (this.currentProjectIndex - 1 + totalProjects) % totalProjects;
                return this.getCurrentProjectDisplay();
                
            case 'list':
            case 'all':
                return this.getProjectsList();
                
            case 'exit':
            case 'quit':
            case 'q':
                this.isNavigating = false;
                return "Exited projects view. Type 'help' to see available commands.";
                
            default:
                // Check if the command is a numeric input
                const projectNumber = parseInt(cmd, 10);
                if (!isNaN(projectNumber)) {
                    const totalProjects = PROJECTS_DATA.projects.length;
                    if (projectNumber >= 1 && projectNumber <= totalProjects) {
                        this.currentProjectIndex = projectNumber - 1; // Convert to zero-based index
                        return this.getCurrentProjectDisplay();
                    } else {
                        return `Invalid project number. Please enter a number between 1 and ${totalProjects}.`;
                    }
                }
                return null; // Let other handlers process the command
        }
    }

    getCurrentProjectDisplay() {
        const project = PROJECTS_DATA.projects[this.currentProjectIndex];
        const navigation = this.getNavigationInstructions();

        return `${this.formatProject(project)}${navigation}`;
    }

    getProjectsList() {
        const projectsList = PROJECTS_DATA.projects
            .map((project, index) => {
                const statusEmoji = this.getStatusEmoji(project.status);
                return `• ${project.name} ${statusEmoji} ${project.status}`;
            })
            .join('\n');

        return `\n📋 ALL PROJECTS OVERVIEW\n\n${projectsList}\n\nCommands:\n• Type 'projects' to start interactive browsing\n• Use project numbers (1-${PROJECTS_DATA.projects.length}) to jump directly\n• Type 'exit' to return to main terminal\n\n`;
    }

    getStatusEmoji(status) {
        const statusMap = {
            'Active Development': '🚧',
            'Completed': '✅',
            'Production': '🚀',
            'Published': '📚',
            'Active': '⚡'
        };
        return statusMap[status] || '📝';
    }

    performAction(cmd) {
        // Handle external links for projects if needed
        if (this.isNavigating) {
            const project = PROJECTS_DATA.projects[this.currentProjectIndex];
            if (project.link && cmd === 'open') {
                window.open(project.link, '_blank');
            }
        }
    }

    // Method to check if currently in navigation mode
    isInNavigationMode() {
        return this.isNavigating;
    }

    // Reset navigation state
    resetNavigation() {
        this.isNavigating = false;
        this.currentProjectIndex = 0;
    }
}
