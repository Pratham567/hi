# Pratham's Interactive Terminal

A personal interactive terminal website showcasing Pratham's professional profile, built with vanilla JavaScript and featuring a terminal-like interface.

## 🚀 Features

- **Interactive Terminal Interface** - Command-based navigation with typing animations
- **Personal Information** - Bio, contact details, resume, and random facts
- **Project Showcase** - Interactive project browser with navigation
- **External Links** - Direct links to LinkedIn, GitHub, and resume
- **Command History** - Navigate previous commands with arrow keys
- **Tab Completion** - Auto-complete commands with Tab key
- **Smart Aliases** - Shorthand commands and typo tolerance
- **Fully Responsive Design** - Optimized for mobile, tablet, and desktop with touch support
- **Modular Architecture** - Clean, maintainable ES6 module system
- **Full Accessibility Support** - WCAG 2.1 AA compliant with comprehensive screen reader support and dynamic ARIA management
- **Performance Optimized** - Adaptive animations and comprehensive performance monitoring
- **Enhanced Error Handling** - User-friendly error messages with retry functionality
- **Keyboard Navigation** - Complete keyboard accessibility with global shortcuts

## 🎯 Available Commands

### Core Commands
- `help` - Show available commands and features
- `bio` / `about` / `info` - Display biographical information
- `contact` / `email` - Show contact information
- `projects` - Interactive project showcase with navigation
- `random` - Display random facts about Pratham
- `date` / `time` - Show current date and time

### External Links
- `resume` / `cv` - Open resume in new tab
- `linkedin` - Open LinkedIn profile
- `github` - Open GitHub profile

### Navigation (within projects)
- `next` / `n` - Next project
- `prev` / `p` - Previous project
- `list` / `all` - Show all projects
- `exit` / `q` - Exit project mode

### Smart Features
- **Command History**: Use ↑/↓ arrow keys to navigate previous commands
- **Tab Completion**: Press Tab to auto-complete commands
- **Aliases**: Use shortcuts like `h` (help), `li` (linkedin), `git` (github)
- **Typo Tolerance**: Misspelled commands suggest corrections
- **Keyboard Shortcuts**: Global shortcuts (Ctrl+?, Ctrl+L, Alt+S, Alt+1, Escape)
- **Accessibility**: Full screen reader support with dynamic ARIA management, semantic HTML, and WCAG 2.1 AA compliance
- **Performance**: Adaptive typing speeds and motion preference detection

## 🏗️ Architecture

The application follows a modular ES6 architecture with clear separation of concerns:

```
terminal/
├── app.js                 # Main entry point
├── constants/             # Configuration and data
│   ├── appConfig.js      # App settings and URLs
│   ├── commands.js       # Command definitions and aliases
│   └── messages.js       # Text content and projects data
├── core/                  # Core functionality
│   ├── Terminal.js       # Main terminal orchestration
│   ├── UIManager.js      # DOM manipulation
│   ├── TypeWriter.js     # Typing animations
│   ├── CommandHistory.js # Command history management
│   ├── TabCompletion.js  # Tab completion logic
│   ├── CommandMatcher.js # Fuzzy matching and aliases
│   ├── ErrorHandler.js   # Error management and validation
│   ├── PerformanceOptimizer.js # Performance monitoring
│   └── AccessibilityManager.js # Accessibility features
└── handlers/              # Command processing
    ├── BaseCommandHandler.js
    ├── CommandRouter.js
    ├── HelpCommandHandler.js
    ├── InfoCommandHandler.js
    ├── ExternalCommandHandler.js
    ├── UtilityCommandHandler.js
    └── ProjectsCommandHandler.js  # Interactive projects
```

## ♿ Accessibility Features

This terminal application is fully **WCAG 2.1 AA compliant** and provides comprehensive accessibility support for users with disabilities.

### 🎯 **Core Accessibility Features**

#### **Screen Reader Support**
- **ARIA Live Regions**: Dynamic content announcements for command results and status updates
- **Semantic HTML**: Proper use of `<section>`, `<main>`, `<form>`, and other semantic elements
- **ARIA Labels**: Comprehensive labeling for all interactive elements and dynamic content
- **Screen Reader Announcements**: Command execution status and result notifications

#### **Keyboard Navigation**
- **Full Keyboard Access**: Complete functionality available without mouse
- **Global Shortcuts**: System-wide keyboard shortcuts for common actions
- **Focus Management**: Intelligent focus handling and visual focus indicators
- **Tab Navigation**: Proper tab order and focus trapping where appropriate

#### **Visual Accessibility**
- **High Contrast Support**: Respects user's high contrast preferences
- **Motion Preferences**: Honors `prefers-reduced-motion` for animations
- **Scalable Text**: Responsive design that works with browser zoom up to 200%
- **Clear Visual Hierarchy**: Consistent styling and logical content structure

### ⌨️ **Keyboard Shortcuts**

| Shortcut | Action | Context |
|----------|--------|---------|
| `Ctrl + ?` | Show keyboard shortcuts help | Global |
| `Ctrl + L` | Clear terminal | Global |
| `Alt + S` | Skip to main terminal input | Global |
| `Alt + 1` | Focus input field | Global |
| `Escape` | Cancel current operation | Global |
| `↑ / ↓` | Navigate command history | Input field |
| `Tab` | Auto-complete commands | Input field |
| `Enter` | Execute command | Input field |

### 🔊 **Screen Reader Experience**

#### **Dynamic Content Announcements**
```javascript
// Example: Command execution announcements
"Command help executed. Result displayed."
"Terminal cleared. Ready for new commands."
"Error: Invalid command. Suggestions available."
```

#### **ARIA Hidden Management**
The application intelligently manages `aria-hidden` attributes:
- **Hidden Elements**: Set `aria-hidden="true"` when content is visually hidden
- **Visible Elements**: Remove `aria-hidden` when content becomes visible
- **Stale Content Prevention**: Prevents screen readers from announcing outdated information

#### **Live Region Implementation**
```html
<!-- Polite announcements for command results -->
<p role="log" aria-live="polite">Command output here</p>

<!-- Assertive announcements for errors -->
<div role="alert" aria-live="assertive">Error messages here</div>

<!-- Status updates -->
<div role="status" aria-live="polite">Loading states here</div>
```

### 🎨 **Visual Accessibility**

#### **Color and Contrast**
- **Terminal Colors**: High contrast green/yellow/red text on dark background
- **Focus Indicators**: Clear visual focus rings for keyboard navigation
- **Error States**: Distinct visual and semantic error indication
- **Status Colors**: Meaningful color coding with text alternatives

#### **Responsive Design**
- **Mobile Accessibility**: Touch-friendly targets (minimum 44px)
- **Zoom Support**: Functional at 200% browser zoom
- **Flexible Layout**: Content reflows properly at all sizes
- **Readable Typography**: Optimized font sizes and line spacing

### 🔧 **Technical Implementation**

#### **ARIA Attributes Used**
```html
<!-- Input field with comprehensive labeling -->
<input
  aria-label="Terminal command input"
  aria-describedby="command-help"
  role="textbox"
  aria-expanded="false"
  aria-haspopup="listbox"
>

<!-- Dynamic content with live regions -->
<p role="log" aria-live="polite" aria-label="Command result">
  <!-- Command output -->
</p>

<!-- Hidden decorative elements -->
<span aria-hidden="true">~> </span>
```

#### **Focus Management**
- **Focus Trapping**: Modal dialogs trap focus within their boundaries
- **Focus Restoration**: Focus returns to appropriate elements after modal close
- **Skip Links**: Hidden skip navigation for keyboard users
- **Focus Indicators**: Clear visual indication of focused elements

#### **Dynamic ARIA Updates**
```javascript
// Example: Dynamic aria-hidden management
clearAllSections() {
    // Hide elements and mark as hidden for screen readers
    this.executedCommandPara.style.display = 'none';
    this.executedCommandPara.setAttribute('aria-hidden', 'true');

    this.resultPara.style.display = 'none';
    this.resultPara.setAttribute('aria-hidden', 'true');
}

displayResult() {
    // Show elements and make accessible to screen readers
    this.executedCommandPara.style.display = 'block';
    this.executedCommandPara.removeAttribute('aria-hidden');

    this.resultPara.style.display = 'block';
    this.resultPara.removeAttribute('aria-hidden');
}
```

### 🧪 **Testing Accessibility**

#### **Screen Reader Testing**
- **macOS**: VoiceOver (Cmd + F5)
- **Windows**: NVDA (free) or JAWS
- **Linux**: Orca screen reader

#### **Keyboard Testing**
1. **Tab Navigation**: Ensure all interactive elements are reachable
2. **Keyboard Shortcuts**: Test all global shortcuts work correctly
3. **Focus Management**: Verify focus moves logically through interface
4. **No Mouse Required**: Complete all tasks using only keyboard

#### **Browser Accessibility Tools**
- **Chrome DevTools**: Lighthouse accessibility audit
- **Firefox**: Accessibility Inspector
- **axe DevTools**: Comprehensive accessibility testing extension

#### **Manual Testing Checklist**
- [ ] All functionality works with keyboard only
- [ ] Screen reader announces all important information
- [ ] Focus indicators are clearly visible
- [ ] Color is not the only way to convey information
- [ ] Text can be zoomed to 200% without horizontal scrolling
- [ ] Motion respects user preferences

### 📚 **Accessibility Standards Compliance**

- **WCAG 2.1 AA**: Full compliance with Web Content Accessibility Guidelines
- **Section 508**: Meets US federal accessibility requirements
- **EN 301 549**: Compliant with European accessibility standard
- **ADA**: Supports Americans with Disabilities Act requirements

## 🚀 Getting Started

1. Clone the repository
2. Serve the files using a local HTTP server (required for ES6 modules):
   ```bash
   python3 -m http.server 8001
   # or
   npx serve . -p 8001
   ```
3. Open `http://localhost:8001` in your browser
4. Type `help` to see available commands

## 📋 Release Notes

### Version 4.0.0 - June 15th, 2025 ♿🚀

**Performance & Accessibility - Phase 4 Complete**

This major release introduces comprehensive accessibility features and performance optimizations, making the terminal fully WCAG 2.1 AA compliant and highly performant.

#### 🔧 **Latest Updates (v4.0.0 Patch)**

- **Version Synchronization**: Fixed version mismatch between HTML static label and JavaScript configuration (now consistently v4.0.0)
- **Skip-Link Accessibility**: Improved skip-link implementation using proper `.sr-only` technique instead of `display: none` for better screen reader compatibility
- **Tab Navigation Fix**: Resolved conflict between accessibility tab navigation and terminal tab completion functionality
- **WCAG Compliance**: Enhanced accessibility implementation following Copilot suggestions for better keyboard navigation

#### ♿ **Accessibility Features**

- **Full WCAG 2.1 AA Compliance**: Complete accessibility implementation with ARIA labels, semantic HTML, and screen reader support
- **Dynamic ARIA Management**: Intelligent `aria-hidden` attribute management prevents screen readers from announcing stale content when terminal is cleared
- **Keyboard Navigation**: Global keyboard shortcuts (Ctrl+?, Ctrl+L, Alt+S, Alt+1, Escape) and enhanced focus management
- **Screen Reader Support**: Live regions for dynamic content announcements and comprehensive ARIA implementation
- **Skip Navigation**: Accessible skip links for keyboard users with alternative activation methods
- **Motion Preferences**: Respects user's `prefers-reduced-motion` settings for animations
- **Hidden Content Management**: Proper handling of hidden terminal sections to prevent screen reader confusion

#### 🚀 **Performance Optimizations**

- **Adaptive Performance**: Dynamic typing speeds based on content length and user preferences
- **Performance Monitoring**: Real-time tracking of command execution times and memory usage
- **Optimized Animations**: Hardware-accelerated animations with conditional rendering
- **Resource Management**: Proper cleanup and memory leak prevention
- **Bundle Optimization Ready**: Infrastructure for lazy loading and code splitting

#### 🔧 **Enhanced Error Handling**

- **User-Friendly Errors**: Clear error messages with retry functionality and recovery options
- **Loading States**: Visual loading indicators with screen reader announcements
- **Input Validation**: Enhanced command validation with helpful suggestions
- **System Health**: Comprehensive system readiness checks and monitoring

#### 🏗️ **New Architecture Components**

- **ErrorHandler.js**: Centralized error management with retry mechanisms
- **PerformanceOptimizer.js**: Performance monitoring and optimization system
- **AccessibilityManager.js**: Comprehensive accessibility feature management
- **Enhanced Terminal.js**: Integrated all Phase 4 features with fallback support

#### 📊 **Technical Improvements**

- **Semantic HTML**: Updated HTML structure with proper roles and ARIA attributes
- **Dynamic ARIA Attributes**: Smart `aria-hidden` management in UIManager.js prevents screen reader confusion during terminal clear operations
- **Enhanced CSS**: Accessibility-focused styling with high contrast support
- **Focus Management**: Intelligent focus trapping and keyboard navigation
- **Event Handling**: Improved keyboard and touch event processing
- **Screen Reader Optimization**: Proper handling of hidden content states to prevent stale content announcements

---

### Version 3.0.0 - June 15th, 2025 🚀

**Enhanced Functionality - Phase 3 Complete**

This major release introduces advanced interactive features, transforming the terminal into a powerful, user-friendly interface with modern conveniences.

#### 🎯 **Major New Features**

- **Interactive Project Showcase**: New `projects` command with full navigation system
- **Command History**: Navigate previous commands with ↑/↓ arrow keys (stores 50 commands)
- **Tab Completion**: Auto-complete commands with Tab key, shows suggestions for multiple matches
- **Smart Command Aliases**: Extensive shorthand system (`h`→help, `li`→linkedin, `git`→github, etc.)
- **Typo Tolerance**: Fuzzy matching suggests corrections for misspelled commands
- **Enhanced Navigation**: Full project browser with next/prev/list/exit commands

#### 🔧 **Technical Enhancements**

- **New Core Modules**: CommandHistory.js, TabCompletion.js, CommandMatcher.js
- **Enhanced Command Router**: Smart routing with alias resolution and fuzzy matching
- **Projects Handler**: Complete interactive project management system
- **Advanced Input Handling**: Sophisticated keyboard event processing
- **Levenshtein Algorithm**: Intelligent typo detection and correction

#### 📊 **User Experience Improvements**

- **Effortless Navigation**: Arrow keys for command history, Tab for completion
- **Intuitive Shortcuts**: Natural aliases and typo forgiveness
- **Rich Project Display**: Detailed project information with tech stacks and highlights
- **Visual Feedback**: Clear suggestions and navigation instructions
- **Maintained Compatibility**: All existing functionality preserved

#### 🎮 **Interactive Features**

- **Project Browser**: Navigate through 5 detailed professional projects
- **Smart Suggestions**: Context-aware command recommendations
- **Seamless Flow**: Smooth transitions between commands and modes
- **Mobile Optimized**: All new features work perfectly on touch devices

---

### Version 2.3.0 - June 14th, 2025 📱

**Mobile Text Wrapping & Background Fixes**

This release improves the mobile experience with enhanced text wrapping and dynamic background coverage.

#### 📱 **Mobile Experience Improvements**

- **Enhanced Text Wrapping**: Improved text wrapping behavior for better readability on mobile devices
- **Dynamic Background Coverage**: Fixed background gradient to properly cover extended content when text wraps
- **Responsive Container Height**: Terminal container now adapts dynamically to content height
- **Mobile Header Optimization**: Cleaned up header formatting to prevent text overlap on small screens

#### 🎯 **Key Technical Fixes**

- **Adaptive Container**: Changed from fixed height (90%) to dynamic height (auto) with max-height constraints
- **Background Extension**: Background gradient now covers full content area regardless of text wrapping
- **Mobile Viewport**: Optimized max-height settings for mobile (95vh) and desktop (90vh) viewports
- **Header Stability**: Maintained clean single-line header format while improving content wrapping

#### 📊 **Impact**

- **Better Mobile Readability**: Text wrapping no longer causes visual issues or cut-off backgrounds
- **Improved Visual Consistency**: Background coverage remains uniform across all content lengths
- **Enhanced User Experience**: Cleaner presentation on mobile devices with proper text flow
- **Responsive Design**: Better adaptation to different screen sizes and content volumes

---

### Version 2.2.0 - June 14th, 2025 🌍

**Enhanced Internationalization - Greeting Keywords Update**

This release enhances the internationalization features by adding geographical context to greeting keywords.

#### 🌍 **Internationalization Improvements**

- **Enhanced Greeting Keywords**: Added country names to all greeting keywords for better geographical context
- **Cultural Context**: Each greeting now displays both language and representative country (e.g., "Hello (English, USA)")
- **Global Representation**: Covers 20 different languages from various continents and cultures
- **Educational Value**: Users can now learn both the language and geographical origin of each greeting

#### 🎯 **Key Features**

- **Comprehensive Coverage**: Greetings from Europe, Asia, Africa, and the Americas
- **Cultural Awareness**: Better representation of global diversity in the terminal interface
- **User Experience**: More informative and educational greeting display
- **Maintained Compatibility**: All existing functionality preserved

#### 📊 **Impact**

- **Educational Enhancement**: Users gain geographical context alongside linguistic diversity
- **Cultural Representation**: Better showcase of global languages and their origins
- **User Engagement**: More informative and interesting greeting interactions
- **International Appeal**: Enhanced appeal for users from different cultural backgrounds

---

### Version 2.1.0 - June 14th, 2025 📱

**Mobile Responsiveness - Phase 2 Enhancement Complete**

This release makes the terminal application fully responsive and mobile-friendly with comprehensive touch support.

#### 📱 **Mobile Responsiveness Improvements**

- **Mobile-First CSS**: Complete responsive design overhaul with mobile-first approach
- **Touch Event Support**: Full touch interaction alongside keyboard events
- **Responsive Breakpoints**: Optimized for mobile (480px), tablet (768px), and desktop (1024px+)
- **Mobile UX Optimizations**: Enhanced input handling, touch targets, and scrolling

#### 🎯 **Key Mobile Features**

- **Touch-to-Focus**: Tap anywhere on terminal to focus input field
- **Virtual Keyboard Support**: Proper handling of mobile keyboards and form submission
- **iOS Optimizations**: Prevents zoom on input focus, optimized touch targets
- **Smooth Scrolling**: Hardware-accelerated scrolling with proper overflow handling
- **Responsive Layout**: Adaptive sizing and spacing for all screen sizes

#### 🔧 **Technical Enhancements**

- **Enhanced Event Handling**: Touch events added alongside keyboard events
- **Mobile Input Management**: Improved focus, selection, and scrolling behavior
- **Performance Optimized**: Faster animations and efficient touch event handling
- **Cross-Browser Support**: Full compatibility with mobile browsers (iOS Safari, Android Chrome, etc.)

#### 📊 **Impact**

- **Mobile Usability**: Dramatically improved user experience on mobile devices
- **Touch Interaction**: Fully functional touch-based navigation
- **Responsive Design**: Seamless experience across all device sizes
- **Accessibility**: Enhanced with proper touch targets and mobile-friendly interactions

---

### Version 2.0.0 - June 14th, 2025 🎉

**Major Architecture Refactor - Phase 1 Enhancement Complete**

This release represents a complete rewrite of the application architecture, transforming it from a monolithic structure to a modern, modular ES6 system.

#### 🏗️ **Code Structure & Modularity Improvements**

- **Massive Code Reduction**: Main app.js reduced from 615 lines to 21 lines (96% reduction)
- **Modular Architecture**: Organized into 12 focused modules with clear responsibilities
- **ES6 Module System**: Full implementation of ES6 imports/exports
- **Separation of Concerns**: Clean separation between constants, core functionality, and command handling

#### 📁 **New File Organization**

- **Constants Modules**: Organized configuration, commands, and messages into separate files
- **Core Modules**: Terminal orchestration, UI management, and typing animations
- **Handler Classes**: Object-oriented command processing with inheritance
- **Clean Entry Point**: Simplified main application file

#### 🔧 **Technical Improvements**

- **Object-Oriented Design**: Command handlers use inheritance and polymorphism
- **Maintainable Code**: Easy to extend with new commands and features
- **Type-Safe Ready**: Structure prepared for future TypeScript migration
- **Performance Optimized**: Better memory management and code organization

#### 🧪 **Quality Assurance**

- **Backward Compatibility**: All existing functionality preserved
- **Thorough Testing**: Verified module loading and command functionality
- **No Breaking Changes**: Seamless upgrade from previous version
- **Documentation**: Comprehensive code documentation and migration notes

#### 🎯 **Developer Experience**

- **Easy Extension**: Adding new commands is now straightforward
- **Clear Structure**: Self-documenting code organization
- **Reusable Components**: Modular design enables code reuse
- **Future-Ready**: Architecture supports upcoming mobile and accessibility enhancements

#### 📈 **Enhancement Roadmap Status**

- **Phase 1**: Code Structure & Modularity ✅ **COMPLETED**
- **Phase 2**: Mobile Responsiveness ✅ **COMPLETED**
- **Phase 3**: Enhanced Functionality ✅ **COMPLETED**
- **Phase 4**: Performance & Accessibility ✅ **COMPLETED**

**🎉 All planned enhancement phases are now complete! The terminal is production-ready with full accessibility compliance and optimized performance.**

---

### Previous Versions

#### Version 1.1.19 - February 20th, 2023
- Initial terminal implementation
- Basic command system
- Typing animations
- External link integration

## 🤝 Contributing

This is a personal project, but suggestions and feedback are welcome! Feel free to open issues or reach out via the contact information available through the terminal.

## 📧 Contact

Use the terminal's `contact` command or reach out directly at go4pratham0897@gmail.com

## 📄 License

This project is for personal use and demonstration purposes.
