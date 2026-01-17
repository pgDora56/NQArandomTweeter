// NQA Random Tweeter - Popup Script
document.addEventListener('DOMContentLoaded', () => {
    const enableToggle = document.getElementById('enableToggle');
    const cooldownInput = document.getElementById('cooldown');
    const messageList = document.getElementById('messageList');
    const newMessageInput = document.getElementById('newMessage');
    const addMessageBtn = document.getElementById('addMessage');
    const saveBtn = document.getElementById('saveBtn');
    const status = document.getElementById('status');

    let messages = [];

    // Load saved settings
    function loadSettings() {
        chrome.storage.sync.get(['enabled', 'messages', 'cooldown'], (result) => {
            enableToggle.checked = result.enabled !== false;
            cooldownInput.value = result.cooldown || 5000;
            messages = result.messages || ['Nice slash!', 'Good timing!'];
            renderMessages();
        });
    }

    // Render message list
    function renderMessages() {
        if (messages.length === 0) {
            messageList.innerHTML = '<div class="empty-state">No messages added</div>';
            return;
        }

        messageList.innerHTML = messages.map((msg, index) => `
            <div class="message-item" data-index="${index}">
                <span class="message-text">${escapeHtml(msg)}</span>
                <button class="btn-delete" data-index="${index}">x</button>
            </div>
        `).join('');

        // Add delete event listeners
        messageList.querySelectorAll('.btn-delete').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const index = parseInt(e.target.dataset.index);
                messages.splice(index, 1);
                renderMessages();
            });
        });
    }

    // Escape HTML to prevent XSS
    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    // Add new message
    function addMessage() {
        const msg = newMessageInput.value.trim();
        if (msg) {
            messages.push(msg);
            newMessageInput.value = '';
            renderMessages();
        }
    }

    // Save settings
    function saveSettings() {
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
    addMessageBtn.addEventListener('click', addMessage);
    
    newMessageInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addMessage();
        }
    });

    saveBtn.addEventListener('click', saveSettings);

    // Initialize
    loadSettings();
});

