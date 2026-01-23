// NQA Random Tweeter - Popup Script
document.addEventListener('DOMContentLoaded', () => {
    const enableToggle = document.getElementById('enableToggle');
    const cooldownInput = document.getElementById('cooldown');
    const messagesTextarea = document.getElementById('messagesTextarea');
    const saveBtn = document.getElementById('saveBtn');
    const status = document.getElementById('status');

    // Load saved settings
    function loadSettings() {
        chrome.storage.sync.get(['enabled', 'messages', 'cooldown'], (result) => {
            enableToggle.checked = result.enabled !== false;
            cooldownInput.value = result.cooldown || 5000;
            
            const messages = result.messages || ['Nice slash!', 'Good timing!'];
            messagesTextarea.value = messages.join('\n');
        });
    }

    // Save settings
    function saveSettings() {
        // Parse messages from textarea (split by newline, filter empty lines)
        const messages = messagesTextarea.value
            .split('\n')
            .map(line => line.trim())
            .filter(line => line.length > 0);

        const settings = {
            enabled: enableToggle.checked,
            cooldown: parseInt(cooldownInput.value) || 5000,
            messages: messages
        };

        chrome.storage.sync.set(settings, () => {
            showStatus('Saved!', 'success');
        });
    }

    // Show status message
    function showStatus(message, type) {
        status.textContent = message;
        status.className = 'status ' + type;
        setTimeout(() => {
            status.textContent = '';
            status.className = 'status';
        }, 2000);
    }

    // Event listeners
    saveBtn.addEventListener('click', saveSettings);

    // Initialize
    loadSettings();
});
