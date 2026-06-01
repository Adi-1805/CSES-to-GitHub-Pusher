# [CSES to GitHub Pusher](https://chromewebstore.google.com/detail/cses-to-github-pusher/pbnmponeodffadeebonldhlobemekdam)


A Chrome extension that automatically pushes your accepted CSES Problem Set solutions to a GitHub repository, keeping your solutions organized and version-controlled.

## Features

- **Automatic Detection**: Monitors CSES submission results and triggers on "ACCEPTED" status.
- **Multi-Language Support**: Recognizes and handles various programming languages (C++, C, Python, Java, etc.) with appropriate file extensions and comment styles.
- **GitHub Integration**: Pushes code files to your specified GitHub repository with proper folder structure (Category/Problem/).
- **README Updates**: Automatically maintains a formatted README.md in your repo with a table of all solved problems and links to solutions.
- **Secure Storage**: Stores GitHub credentials locally in Chrome storage.
- **User-Friendly Setup**: Guided onboarding for first-time users with step-by-step instructions.

## How It Works

1. **Content Script**: Runs on CSES result pages, extracts problem name, category, language, and code when a submission is accepted.
2. **Background Script**: Receives the extracted data, authenticates with GitHub API, and pushes the code file to the repository.
3. **README Management**: Updates the repository's README.md with a new entry or appends to existing problems, creating a clean index of solutions.

## Technologies Used

- **JavaScript**: Core extension logic
- **Chrome Extension APIs**: Storage, runtime messaging, content scripts
- **GitHub REST API**: File operations and repository management
- **Base64 Encoding**: For code content transmission

## Installation

1. Clone or download this repository.
2. Open Chrome and navigate to `chrome://extensions/`.
3. Enable "Developer mode" in the top right.
4. Click "Load unpacked" and select the project folder.
5. The extension should now appear in your extensions list.

## Setup

1. Click the extension icon in Chrome to open the settings popup.
2. Follow the guided setup to create a GitHub Personal Access Token with 'repo' scope.
3. Enter your GitHub username, repository name, and token.
4. Save the settings.

## Usage

1. Solve problems on [CSES.fi](https://cses.fi/problemset/).
2. Submit your solution and wait for "ACCEPTED" status.
3. The extension will automatically push your code to GitHub and update the README.
4. Check your repository for the new files and updated index.

## Repository Structure

After using the extension, your GitHub repo will look like:

```
CSES-Solutions/
├── README.md (auto-generated index)
├── Introductory_Problems/
│   ├── Weird_Algorithm/
│   │   └── Weird_Algorithm.cpp
│   └── ...
└── ...
```

## Permissions Required

- **Storage**: To save GitHub credentials locally.
- **Host Permissions**: Access to `https://cses.fi/*` for content extraction and `https://api.github.com/*` for GitHub operations.

## Security Notes

- Credentials are stored locally in Chrome's secure storage.
- The Personal Access Token requires only 'repo' scope for repository operations.
- No data is transmitted to external servers except GitHub's official API.

## Contributing

Feel free to submit issues or pull requests for improvements, additional language support, or bug fixes.

## License

This project is open-source. Use at your own risk.
