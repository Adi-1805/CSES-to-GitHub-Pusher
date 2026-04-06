console.log("CSES Pusher: Observer initialized.");

let hasExtracted = false;

function detectLanguage(langText) {
    langText = langText.toLowerCase();
    if (langText.includes("c++")) return { name: "C++", ext: ".cpp", commentStyle: "c" };
    if (langText.startsWith("c ") || langText === "c") return { name: "C", ext: ".c", commentStyle: "c" };
    if (langText.includes("assembly")) return { name: "Assembly", ext: ".asm", commentStyle: "asm" };
    if (langText.includes("haskell")) return { name: "Haskell", ext: ".hs", commentStyle: "hs" };
    if (langText.includes("java") && !langText.includes("javascript")) return { name: "Java", ext: ".java", commentStyle: "c" };
    if (langText.includes("node") || langText.includes("javascript")) return { name: "JavaScript", ext: ".js", commentStyle: "c" };
    if (langText.includes("pascal")) return { name: "Pascal", ext: ".pas", commentStyle: "pas" };
    if (langText.includes("python")) return { name: "Python", ext: ".py", commentStyle: "hash" };
    if (langText.includes("ruby")) return { name: "Ruby", ext: ".rb", commentStyle: "hash" };
    if (langText.includes("rust")) return { name: "Rust", ext: ".rs", commentStyle: "c" };
    if (langText.includes("scala")) return { name: "Scala", ext: ".scala", commentStyle: "c" };
    console.log("CSES Pusher: Unrecognized language ->", langText, ". Defaulting to Text.")
    return { name: "Text", ext: ".txt", commentStyle: "hash" }; 
}

function generateHeader(problemName, category, langInfo) {
    const date = new Date().toISOString().split('T')[0];
    const headerLines = [
        `Problem Name: ${problemName}`,
        `Language: ${langInfo.name}`,
        `Category: ${category}`,
        `Date: ${date}`
    ];

    switch (langInfo.commentStyle) {
        case "hash": return headerLines.map(line => `# ${line}`).join('\n') + '\n\n';
        case "hs": return headerLines.map(line => `-- ${line}`).join('\n') + '\n\n';
        case "asm": return headerLines.map(line => `; ${line}`).join('\n') + '\n\n';
        case "pas": return `{\n${headerLines.map(line => `  ${line}`).join('\n')}\n}\n\n`;
        case "c": 
        default: return `/*\n${headerLines.map(line => ` * ${line}`).join('\n')}\n */\n\n`;
    }
}

function extractAndSend() {
    if (hasExtracted) return true;

    // Wait until the final result is officially ACCEPTED
    const pageText = document.body.innerText;
    if (!pageText.includes("ACCEPTED") && !pageText.includes("100 / 100")) {
        return false;
    }

    hasExtracted = true;

    let category = "Uncategorized";
    const sidebarHeader = document.querySelector('.nav.sidebar h4');
    if (sidebarHeader) {
        category = sidebarHeader.innerText.trim().replace(/\s+/g, '_');
    }

    let problemName = "Unknown_Problem";
    if (document.title && document.title.includes(" - ")) {
        problemName = document.title.split(" - ")[1].trim().replace(/\s+/g, '_').replace(/[^a-zA-Z0-9_]/g, '');
    }

    // --- THE BULLETPROOF LANGUAGE EXTRACTOR ---
    let langInfo = { name: "C++", ext: ".cpp", commentStyle: "c" }; // Default fallback
    const rows = document.querySelectorAll('table tr');
    
    for (let row of rows) {
        const rowText = row.innerText || row.textContent;
        // If the row contains "Language:", split the string and grab the second half
        if (rowText.includes("Language:")) {
            const rawLangText = rowText.split("Language:")[1].trim();
            console.log("CSES Pusher: Found raw language text ->", rawLangText);
            langInfo = detectLanguage(rawLangText);
            break;
        }
    }
    // ------------------------------------------

    const codeElement = document.querySelector('pre.highlight code') || document.querySelector('pre');
    if (!codeElement) {
        hasExtracted = false;
        return false;
    }

    const rawCode = codeElement.innerText;
    const finalCode = generateHeader(problemName, category, langInfo) + rawCode;

    console.log(`CSES Pusher: Verification passed for ${problemName} (${langInfo.name}). Sending...`);

    chrome.runtime.sendMessage({
        action: "PREPARE_GITHUB_PUSH",
        payload: {
            problemName: problemName,
            category: category,
            code: finalCode,
            extension: langInfo.ext,
            languageName: langInfo.name
        }
    });

    return true;
}

const observer = new MutationObserver((mutations, obs) => {
    if (extractAndSend()) obs.disconnect();
});

observer.observe(document.body, { childList: true, subtree: true, characterData: true });
setTimeout(extractAndSend, 500);