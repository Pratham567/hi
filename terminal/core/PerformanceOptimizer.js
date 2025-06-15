/**
 * PerformanceOptimizer - Handles performance optimizations and monitoring
 * Phase 4 Enhancement: Performance & Accessibility
 */

export class PerformanceOptimizer {
    constructor() {
        this.animationFrameId = null;
        this.memoryMonitoringIntervalId = null;
        this.performanceMetrics = {
            commandExecutionTimes: [],
            typingAnimationTimes: [],
            memoryUsage: []
        };
        this.isReducedMotion = this.checkReducedMotionPreference();
        this.setupPerformanceMonitoring();
    }

    /**
     * Check if user prefers reduced motion
     * @returns {boolean} - Whether reduced motion is preferred
     */
    checkReducedMotionPreference() {
        return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }

    /**
     * Setup performance monitoring
     */
    setupPerformanceMonitoring() {
        // Monitor reduced motion preference changes
        const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        mediaQuery.addEventListener('change', (e) => {
            this.isReducedMotion = e.matches;
            this.updateAnimationSettings();
        });

        // Monitor memory usage periodically
        if ('memory' in performance) {
            this.memoryMonitoringIntervalId = setInterval(() => {
                this.recordMemoryUsage();
            }, 30000); // Every 30 seconds
        }
    }

    /**
     * Update animation settings based on user preferences
     */
    updateAnimationSettings() {
        const root = document.documentElement;
        
        if (this.isReducedMotion) {
            root.style.setProperty('--animation-duration', '0.01ms');
            root.style.setProperty('--transition-duration', '0.01ms');
        } else {
            root.style.removeProperty('--animation-duration');
            root.style.removeProperty('--transition-duration');
        }
    }

    /**
     * Optimize typing animation based on content length and user preferences
     * @param {number} contentLength - Length of content to type
     * @param {number} baseSpeed - Base typing speed
     * @returns {number} - Optimized typing speed
     */
    optimizeTypingSpeed(contentLength, baseSpeed) {
        if (this.isReducedMotion) {
            return 1; // Nearly instant for reduced motion
        }

        // Adaptive speed based on content length
        if (contentLength > 500) {
            return Math.max(baseSpeed * 0.3, 10); // Faster for long content
        } else if (contentLength > 200) {
            return Math.max(baseSpeed * 0.6, 15);
        }

        return baseSpeed;
    }

    /**
     * Debounce function to limit function calls
     * @param {Function} func - Function to debounce
     * @param {number} wait - Wait time in milliseconds
     * @returns {Function} - Debounced function
     */
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    /**
     * Throttle function to limit function calls
     * @param {Function} func - Function to throttle
     * @param {number} limit - Time limit in milliseconds
     * @returns {Function} - Throttled function
     */
    throttle(func, limit) {
        let inThrottle;
        return function(...args) {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }

    /**
     * Optimize DOM operations by batching them
     * @param {Function[]} operations - Array of DOM operations
     */
    batchDOMOperations(operations) {
        if (this.animationFrameId) {
            cancelAnimationFrame(this.animationFrameId);
        }

        this.animationFrameId = requestAnimationFrame(() => {
            operations.forEach(operation => {
                if (typeof operation === 'function') {
                    operation();
                }
            });
        });
    }

    /**
     * Lazy load command handlers to reduce initial bundle size
     * @param {string} handlerName - Name of the handler to load
     * @returns {Promise} - Promise that resolves with the handler
     */
    async lazyLoadHandler(handlerName) {
        const startTime = performance.now();
        
        try {
            let handler;
            
            switch (handlerName) {
                case 'projects':
                    handler = await import('../handlers/ProjectsCommandHandler.js');
                    break;
                case 'help':
                    handler = await import('../handlers/HelpCommandHandler.js');
                    break;
                case 'info':
                    handler = await import('../handlers/InfoCommandHandler.js');
                    break;
                case 'external':
                    handler = await import('../handlers/ExternalCommandHandler.js');
                    break;
                case 'utility':
                    handler = await import('../handlers/UtilityCommandHandler.js');
                    break;
                default:
                    throw new Error(`Unknown handler: ${handlerName}`);
            }

            const loadTime = performance.now() - startTime;
            console.log(`Handler ${handlerName} loaded in ${loadTime.toFixed(2)}ms`);
            
            return handler;
        } catch (error) {
            console.error(`Failed to load handler ${handlerName}:`, error);
            throw error;
        }
    }

    /**
     * Measure and record command execution time
     * @param {string} command - Command being executed
     * @param {Function} executionFunction - Function to measure
     * @returns {Promise} - Promise that resolves with execution result
     */
    async measureCommandExecution(command, executionFunction) {
        const startTime = performance.now();
        
        try {
            const result = await executionFunction();
            const executionTime = performance.now() - startTime;
            
            this.recordCommandExecutionTime(command, executionTime);
            
            return result;
        } catch (error) {
            const executionTime = performance.now() - startTime;
            this.recordCommandExecutionTime(command, executionTime, true);
            throw error;
        }
    }

    /**
     * Record command execution time
     * @param {string} command - Command that was executed
     * @param {number} time - Execution time in milliseconds
     * @param {boolean} failed - Whether the command failed
     */
    recordCommandExecutionTime(command, time, failed = false) {
        this.performanceMetrics.commandExecutionTimes.push({
            command,
            time,
            failed,
            timestamp: Date.now()
        });

        // Keep only last 100 measurements
        if (this.performanceMetrics.commandExecutionTimes.length > 100) {
            this.performanceMetrics.commandExecutionTimes.shift();
        }

        // Log slow commands
        if (time > 1000) {
            console.warn(`Slow command execution: ${command} took ${time.toFixed(2)}ms`);
        }
    }

    /**
     * Record memory usage
     */
    recordMemoryUsage() {
        if ('memory' in performance) {
            const memory = performance.memory;
            this.performanceMetrics.memoryUsage.push({
                used: memory.usedJSHeapSize,
                total: memory.totalJSHeapSize,
                limit: memory.jsHeapSizeLimit,
                timestamp: Date.now()
            });

            // Keep only last 50 measurements
            if (this.performanceMetrics.memoryUsage.length > 50) {
                this.performanceMetrics.memoryUsage.shift();
            }

            // Warn about high memory usage
            const usagePercent = (memory.usedJSHeapSize / memory.jsHeapSizeLimit) * 100;
            if (usagePercent > 80) {
                console.warn(`High memory usage: ${usagePercent.toFixed(1)}%`);
            }
        }
    }

    /**
     * Get performance metrics summary
     * @returns {Object} - Performance metrics summary
     */
    getPerformanceMetrics() {
        const commandTimes = this.performanceMetrics.commandExecutionTimes;
        const avgCommandTime = commandTimes.length > 0 
            ? commandTimes.reduce((sum, metric) => sum + metric.time, 0) / commandTimes.length 
            : 0;

        const failedCommands = commandTimes.filter(metric => metric.failed).length;
        const successRate = commandTimes.length > 0 
            ? ((commandTimes.length - failedCommands) / commandTimes.length) * 100 
            : 100;

        return {
            averageCommandTime: avgCommandTime.toFixed(2),
            totalCommands: commandTimes.length,
            failedCommands,
            successRate: successRate.toFixed(1),
            memoryUsage: this.performanceMetrics.memoryUsage.slice(-1)[0] || null,
            isReducedMotion: this.isReducedMotion
        };
    }

    /**
     * Optimize images and media for better performance
     * @param {HTMLElement} container - Container to optimize
     */
    optimizeMedia(container) {
        const images = container.querySelectorAll('img');
        
        images.forEach(img => {
            // Add loading="lazy" for images below the fold
            if (!img.hasAttribute('loading')) {
                img.setAttribute('loading', 'lazy');
            }
            
            // Add proper alt text if missing
            if (!img.hasAttribute('alt')) {
                img.setAttribute('alt', '');
            }
        });
    }

    /**
     * Clean up resources to prevent memory leaks
     */
    cleanup() {
        if (this.animationFrameId) {
            cancelAnimationFrame(this.animationFrameId);
        }

        // Clear memory monitoring interval to prevent memory leaks
        if (this.memoryMonitoringIntervalId) {
            clearInterval(this.memoryMonitoringIntervalId);
            this.memoryMonitoringIntervalId = null;
        }

        // Clear old metrics
        this.performanceMetrics.commandExecutionTimes = [];
        this.performanceMetrics.typingAnimationTimes = [];
        this.performanceMetrics.memoryUsage = [];
    }
}
