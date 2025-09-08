/**
 * Custom Logging Middleware for AFFORDMED URL Shortener
 * This replaces all console.log and built-in logging functionality
 * as per evaluation requirements
 */

class CustomLogger {
    constructor() {
        this.logs = [];
        this.logLevels = {
            ERROR: 'ERROR',
            WARN: 'WARN', 
            INFO: 'INFO',
            DEBUG: 'DEBUG'
        };
        this.maxLogs = 1000; // Prevent memory overflow
    }

    /**
     * Log an error message
     * @param {string} message - Error message
     * @param {Object} context - Additional context data
     */
    error(message, context = {}) {
        this._log(this.logLevels.ERROR, message, context);
    }

    /**
     * Log a warning message
     * @param {string} message - Warning message
     * @param {Object} context - Additional context data
     */
    warn(message, context = {}) {
        this._log(this.logLevels.WARN, message, context);
    }

    /**
     * Log an info message
     * @param {string} message - Info message
     * @param {Object} context - Additional context data
     */
    info(message, context = {}) {
        this._log(this.logLevels.INFO, message, context);
    }

    /**
     * Log a debug message
     * @param {string} message - Debug message
     * @param {Object} context - Additional context data
     */
    debug(message, context = {}) {
        this._log(this.logLevels.DEBUG, message, context);
    }

    /**
     * Internal logging method
     * @param {string} level - Log level
     * @param {string} message - Log message
     * @param {Object} context - Additional context
     * @private
     */
    _log(level, message, context) {
        const logEntry = {
            timestamp: new Date().toISOString(),
            level: level,
            message: message,
            context: context,
            userAgent: navigator.userAgent,
            url: window.location.href
        };

        this.logs.push(logEntry);

        // Maintain log size limit
        if (this.logs.length > this.maxLogs) {
            this.logs.shift();
        }

        // Store in sessionStorage for persistence across page reloads
        try {
            sessionStorage.setItem('affordmed_logs', JSON.stringify(this.logs));
        } catch (e) {
            // If sessionStorage fails, continue without persistence
        }

        // Visual logging indicator (for development/debugging)
        this._displayLogIndicator(level, message);
    }

    /**
     * Display visual log indicator
     * @param {string} level - Log level
     * @param {string} message - Log message
     * @private
     */
    _displayLogIndicator(level, message) {
        // Create a subtle visual indicator for logging
        const indicator = document.createElement('div');
        indicator.style.cssText = `
            position: fixed;
            top: 10px;
            right: 10px;
            background: ${this._getLogColor(level)};
            color: white;
            padding: 5px 10px;
            border-radius: 4px;
            font-size: 12px;
            z-index: 10000;
            opacity: 0.8;
            max-width: 300px;
            word-wrap: break-word;
        `;
        indicator.textContent = `${level}: ${message}`;
        document.body.appendChild(indicator);

        // Remove indicator after 3 seconds
        setTimeout(() => {
            if (indicator.parentNode) {
                indicator.parentNode.removeChild(indicator);
            }
        }, 3000);
    }

    /**
     * Get color for log level
     * @param {string} level - Log level
     * @returns {string} - CSS color
     * @private
     */
    _getLogColor(level) {
        const colors = {
            ERROR: '#d32f2f',
            WARN: '#f57c00',
            INFO: '#1976d2',
            DEBUG: '#388e3c'
        };
        return colors[level] || '#666';
    }

    /**
     * Get all logs
     * @returns {Array} - Array of log entries
     */
    getLogs() {
        return [...this.logs];
    }

    /**
     * Get logs by level
     * @param {string} level - Log level to filter by
     * @returns {Array} - Filtered log entries
     */
    getLogsByLevel(level) {
        return this.logs.filter(log => log.level === level);
    }

    /**
     * Clear all logs
     */
    clearLogs() {
        this.logs = [];
        try {
            sessionStorage.removeItem('affordmed_logs');
        } catch (e) {
            // Continue if sessionStorage fails
        }
    }

    /**
     * Export logs as JSON
     * @returns {string} - JSON string of logs
     */
    exportLogs() {
        return JSON.stringify(this.logs, null, 2);
    }

    /**
     * Load logs from sessionStorage
     */
    loadFromStorage() {
        try {
            const stored = sessionStorage.getItem('affordmed_logs');
            if (stored) {
                this.logs = JSON.parse(stored);
            }
        } catch (e) {
            this.warn('Failed to load logs from storage', { error: e.message });
        }
    }
}

// Create singleton instance
const logger = new CustomLogger();

// Load any existing logs from storage
logger.loadFromStorage();

// Export the logger instance
export default logger;

// Also export the class for testing purposes
export { CustomLogger };
