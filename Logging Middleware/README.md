# Logging Middleware

This directory contains the custom logging middleware implementation for the AFFORDMED URL Shortener application.

## Overview

The custom logger replaces all console.log and built-in logging functionality as required by the evaluation criteria. It provides:

- Multiple log levels (ERROR, WARN, INFO, DEBUG)
- Persistent logging across page reloads
- Visual log indicators for development
- Log export functionality
- Memory management to prevent overflow

## Usage

```javascript
import logger from './logger.js';

// Log different levels
logger.error('An error occurred', { userId: 123 });
logger.warn('Warning message', { context: 'validation' });
logger.info('Information message', { action: 'url_created' });
logger.debug('Debug information', { data: someObject });

// Get logs
const allLogs = logger.getLogs();
const errorLogs = logger.getLogsByLevel('ERROR');

// Export logs
const logExport = logger.exportLogs();

// Clear logs
logger.clearLogs();
```

## Features

- **No Console Logging**: Completely replaces console.log functionality
- **Persistent Storage**: Logs survive page reloads via sessionStorage
- **Visual Indicators**: Subtle on-screen notifications for log events
- **Memory Management**: Automatic cleanup to prevent memory overflow
- **Export Capability**: JSON export for debugging and analysis
- **Context Support**: Rich context data for each log entry

## Integration

The logger is designed to be extensively used throughout the React application as mandated by the evaluation requirements. All application events, errors, and debugging information should be logged using this middleware.
