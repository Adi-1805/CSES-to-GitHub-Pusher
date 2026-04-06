document.addEventListener('DOMContentLoaded', () => {
    // Views
    const welcomeView = document.getElementById('welcome-view');
    const settingsView = document.getElementById('settings-view');

    // Inputs & Buttons
    const usernameInput = document.getElementById('username');
    const repoInput = document.getElementById('repo');
    const tokenInput = document.getElementById('token');
    
    const getStartedBtn = document.getElementById('getStartedBtn');
    const saveBtn = document.getElementById('saveBtn');
    const backBtn = document.getElementById('backBtn');
    const statusDiv = document.getElementById('status');

    // --- 1. SMART INITIALIZATION ---
    chrome.storage.local.get(['githubUsername', 'githubRepo', 'githubToken'], (items) => {
        // If they already have a token saved, skip the onboarding
        if (items.githubToken) {
            welcomeView.classList.add('hidden');
            settingsView.classList.remove('hidden');
            
            // Pre-fill existing data
            if (items.githubUsername) usernameInput.value = items.githubUsername;
            if (items.githubRepo) repoInput.value = items.githubRepo;
            if (items.githubToken) tokenInput.value = items.githubToken;
        } else {
            // First time user! Show welcome view.
            welcomeView.classList.remove('hidden');
            settingsView.classList.add('hidden');
        }
    });

    // --- 2. NAVIGATION LOGIC ---
    getStartedBtn.addEventListener('click', () => {
        welcomeView.classList.add('hidden');
        settingsView.classList.remove('hidden');
    });

    backBtn.addEventListener('click', () => {
        settingsView.classList.add('hidden');
        welcomeView.classList.remove('hidden');
    });

    // --- 3. SAVE LOGIC ---
    saveBtn.addEventListener('click', () => {
        const data = {
            githubUsername: usernameInput.value.trim(),
            githubRepo: repoInput.value.trim(),
            githubToken: tokenInput.value.trim()
        };

        chrome.storage.local.set(data, () => {
            // Show success message briefly
            statusDiv.classList.remove('hidden');
            setTimeout(() => {
                statusDiv.classList.add('hidden');
            }, 2000);
        });
    });
});