// NQA Random Tweeter - Content Script
(function() {
    'use strict';

    // State management
    let isEnabled = true;
    let messages = ['Nice slash!', 'Good timing!'];
    let cooldownMs = 5000;
    let isOnCooldown = false;

    // Load settings from storage
    function loadSettings() {
        chrome.storage.sync.get(['enabled', 'messages', 'cooldown'], (result) => {
            if (result.enabled !== undefined) {
                isEnabled = result.enabled;
            }
            if (result.messages && result.messages.length > 0) {
                messages = result.messages;
            }
            if (result.cooldown !== undefined) {
                cooldownMs = result.cooldown;
            }
            console.log('[NQA Random Tweeter] Settings loaded:', { isEnabled, messages, cooldownMs });
        });
    }

    // Listen for storage changes
    chrome.storage.onChanged.addListener((changes, namespace) => {
        if (namespace === 'sync') {
            if (changes.enabled !== undefined) {
                isEnabled = changes.enabled.newValue;
            }
            if (changes.messages !== undefined) {
                messages = changes.messages.newValue;
            }
            if (changes.cooldown !== undefined) {
                cooldownMs = changes.cooldown.newValue;
            }
            console.log('[NQA Random Tweeter] Settings updated:', { isEnabled, messages, cooldownMs });
        }
    });

    // Send a message to the chat
    function sendChatMessage(message) {
        const chatBox = document.querySelector('#chat textarea.chat-box');
        const submitButton = document.querySelector('#chat .ui.submit.button');

        if (!chatBox || !submitButton) {
            console.error('[NQA Random Tweeter] Chat elements not found');
            return false;
        }

        // Set the message
        chatBox.value = message;
        
        // Trigger input event to ensure any listeners are notified
        chatBox.dispatchEvent(new Event('input', { bubbles: true }));
        chatBox.dispatchEvent(new Event('change', { bubbles: true }));

        // Click the submit button
        submitButton.click();

        console.log('[NQA Random Tweeter] Message sent:', message);
        return true;
    }

    // Get a random message from the list
    function getRandomMessage() {
        if (messages.length === 0) {
            return null;
        }
        const index = Math.floor(Math.random() * messages.length);
        return messages[index];
    }

    // Handle slashed detection
    function handleSlashedDetected(playerElement) {
        if (!isEnabled) {
            console.log('[NQA Random Tweeter] Disabled, ignoring slashed');
            return;
        }

        if (isOnCooldown) {
            console.log('[NQA Random Tweeter] On cooldown, ignoring slashed');
            return;
        }

        const playerName = playerElement.querySelector('.name')?.textContent || 'Unknown';
        console.log('[NQA Random Tweeter] Slashed detected for player:', playerName);

        // Start cooldown
        isOnCooldown = true;
        setTimeout(() => {
            isOnCooldown = false;
            console.log('[NQA Random Tweeter] Cooldown ended');
        }, cooldownMs);

        // Send random message
        const message = getRandomMessage();
        if (message) {
            // Small delay to avoid interfering with the game
            setTimeout(() => {
                sendChatMessage(message);
            }, 100);
        }
    }

    // Set up MutationObserver to watch for slashed class
    function setupObserver() {
        const playersContainer = document.getElementById('players');
        
        if (!playersContainer) {
            console.error('[NQA Random Tweeter] Players container not found, retrying in 1s...');
            setTimeout(setupObserver, 1000);
            return;
        }

        const observer = new MutationObserver((mutations) => {
            for (const mutation of mutations) {
                if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
                    const target = mutation.target;
                    const oldClass = mutation.oldValue || '';
                    const newClass = target.className || '';
                    
                    // Debug log for all class changes in players
                    console.log('[NQA Random Tweeter] Class changed:', {
                        element: target.tagName,
                        oldClass: oldClass,
                        newClass: newClass
                    });
                    
                    // Check if slashed was NEWLY ADDED (not in old, but in new)
                    const hadSlashed = oldClass.split(' ').includes('slashed');
                    const hasSlashed = newClass.split(' ').includes('slashed');
                    
                    if (!hadSlashed && hasSlashed) {
                        // slashed was just added - find the player element
                        const playerElement = target.classList.contains('player') 
                            ? target 
                            : target.closest('.player');
                        
                        if (playerElement) {
                            console.log('[NQA Random Tweeter] Slashed ADDED to player:', playerElement);
                            handleSlashedDetected(playerElement);
                        }
                    }
                }
            }
        });

        // Observe the players container and all descendants
        observer.observe(playersContainer, {
            attributes: true,
            attributeFilter: ['class'],
            attributeOldValue: true,
            subtree: true
        });

        console.log('[NQA Random Tweeter] Observer set up successfully');
    }

    // Initialize
    function init() {
        console.log('[NQA Random Tweeter] Initializing...');
        loadSettings();
        
        // Wait for DOM to be ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', setupObserver);
        } else {
            setupObserver();
        }
    }

    init();
})();

