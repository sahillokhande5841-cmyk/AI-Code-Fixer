# AI Code Fixer – Chrome Extension

> **Development Status**: **PLANNED FOR PHASE 8**  
> *Do not implement Chrome Extension until Phase 7 is approved and completed.*

---

## Planned Architecture

The AI Code Fixer Chrome Extension will be built according to the Google Chrome Manifest V3 standard:
- **DevTools Panel**: Injects into browser developer tools to intercept unhandled console runtime exceptions and network errors.
- **Content Scripts**: Injects a 1-click "Fix in AI Code Fixer" button on GitHub and GitLab pull request diffs and stack trace views.
- **Service Worker**: Handles background communication and authentication handshakes with the AI Code Fixer API Gateway.
- **Popup UI**: Quick code snippet analyzer and session history viewer.

### Target Directory Layout (Phase 8)
```
chrome-extension/
├── manifest.json
├── src/
│   ├── background/   # Service worker
│   ├── content/      # DOM injection scripts
│   ├── devtools/     # DevTools panel & panel.html
│   └── popup/        # Browser action popup UI
├── assets/           # Icons and logos
└── README.md
```
