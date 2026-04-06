// Safe Base64 encoding/decoding for UTF-8
function utf8_to_b64(str) { return btoa(unescape(encodeURIComponent(str))); }
function b64_to_utf8(str) { return decodeURIComponent(escape(atob(str))); }

// Listen for the content script
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.action === "PREPARE_GITHUB_PUSH") {
        
        // --- FETCH CREDENTIALS DYNAMICALLY ---
        chrome.storage.local.get(['githubUsername', 'githubRepo', 'githubToken'], (creds) => {
            if (!creds.githubUsername || !creds.githubRepo || !creds.githubToken) {
                console.error("CSES Pusher: Missing credentials. Please click the extension icon and configure your settings.");
                return;
            }

            const { problemName, category, code, extension, languageName } = message.payload;
            
            // Pass the dynamic credentials into the function
            pushToGitHub(problemName, category, code, extension, languageName, creds);
        });
    }
});

async function pushToGitHub(problemName, category, code, extension, languageName, creds) {
    const fileName = `${problemName}${extension}`;
    const path = `${category}/${problemName}/${fileName}`; 
    const apiUrl = `https://api.github.com/repos/${creds.githubUsername}/${creds.githubRepo}/contents/${path}`;
    
    const contentBase64 = utf8_to_b64(code);
    let fileSha = null;

    try {
        const getResponse = await fetch(apiUrl, {
            headers: { 'Authorization': `Bearer ${creds.githubToken}`, 'Accept': 'application/vnd.github+json' }
        });
        if (getResponse.ok) fileSha = (await getResponse.json()).sha;
    } catch (e) { console.error("Error checking file:", e); }

    const body = { message: `Add ${languageName} solution for ${problemName}`, content: contentBase64 };
    if (fileSha) body.sha = fileSha;

    try {
        const putResponse = await fetch(apiUrl, {
            method: 'PUT',
            headers: {
                'Authorization': `Bearer ${creds.githubToken}`,
                'Accept': 'application/vnd.github+json',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(body)
        });

        if (putResponse.ok) {
            console.log(`Success! Pushed to: ${category}/${problemName}`);
            updateReadme(problemName, category, path, languageName, creds); 
        } else {
            console.error("GitHub API Error:", await putResponse.json());
        }
    } catch (error) { console.error("Network Error:", error); }
}

async function updateReadme(problemName, category, filePath, languageName, creds) {
    const readmeUrl = `https://api.github.com/repos/${creds.githubUsername}/${creds.githubRepo}/contents/README.md`;
    let readmeSha = null;
    
    // Default template if no README exists at all
    let currentReadme = `# 🏆 CSES Solutions\n\nMy accepted solutions to the [CSES Problem Set](https://cses.fi/problemset/), automatically synced via a custom Chrome Extension.\n`;

    try {
        const getResponse = await fetch(readmeUrl, {
            headers: { 'Authorization': `Bearer ${creds.githubToken}`, 'Accept': 'application/vnd.github+json' }
        });
        if (getResponse.ok) {
            const data = await getResponse.json();
            readmeSha = data.sha;
            currentReadme = b64_to_utf8(data.content);
        }
    } catch (e) { console.log("No existing README found, creating a new one."); }

    const cleanProblemName = problemName.replace(/_/g, ' ');
    const cleanCategory = category.replace(/_/g, ' ');
    const githubFileLink = `https://github.com/${creds.githubUsername}/${creds.githubRepo}/blob/main/${filePath}`;
    const linkMarkdown = `[ ${languageName} ](${githubFileLink})`;

    let lines = currentReadme.split('\n');
    let problemRowIndex = lines.findIndex(line => line.includes(`| ${cleanProblemName} |`));

    if (problemRowIndex !== -1) {
        // Problem exists. Append new language.
        if (lines[problemRowIndex].includes(`[ ${languageName} ]`)) return;
        lines[problemRowIndex] = lines[problemRowIndex].replace(/\s*\|\s*$/, '') + ` • ${linkMarkdown} |`;
    } else {
        // Find the table header
        let tableHeaderIndex = lines.findIndex(line => line.includes("| :--- | :--- | :--- |"));
        
        if (tableHeaderIndex !== -1) {
            // Table exists, insert row cleanly
            lines.splice(tableHeaderIndex + 1, 0, `| ${cleanProblemName} | ${cleanCategory} | ${linkMarkdown} |`);
        } else {
            // BUG FIX: Table DOES NOT exist (e.g., default GitHub README). Build the table at the bottom.
            lines.push(`\n## 📑 Solutions Index\n`);
            lines.push(`| Problem | Category | Solutions |`);
            lines.push(`| :--- | :--- | :--- |`);
            lines.push(`| ${cleanProblemName} | ${cleanCategory} | ${linkMarkdown} |`);
        }
    }

    const body = {
        message: `Update README with ${languageName} solution for ${problemName}`,
        content: utf8_to_b64(lines.join('\n'))
    };
    if (readmeSha) body.sha = readmeSha;

    try {
        await fetch(readmeUrl, {
            method: 'PUT',
            headers: {
                'Authorization': `Bearer ${creds.githubToken}`,
                'Accept': 'application/vnd.github+json',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(body)
        });
        console.log("README successfully updated and formatted!");
    } catch (error) { console.error("Error updating README:", error); }
}