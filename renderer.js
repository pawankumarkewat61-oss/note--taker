window.addEventListener('DOMContentLoaded', async () => {
    const textarea = document.getElementById('note');
    const saveBtn = document.getElementById('save');
    const statusEl = document.getElementById('status');

    const savedNote = await window.electronAPI.loadNote() || "";
    textarea.value = savedNote;
    let lastSavedText = textarea.value;

    const updateStatus = (msg, autoClear = false) => {
        if (!statusEl) return;
        statusEl.textContent = msg;
        if (autoClear) {
            setTimeout(() => {
                if (statusEl.textContent === msg) statusEl.textContent = 'Ready';
            }, 3000);
        }
    };

    saveBtn.addEventListener('click', async () => {
        try {
            updateStatus('Saving...');
            await window.electronAPI.saveNote(textarea.value);
            lastSavedText = textarea.value;
            updateStatus('Saved successfully!', true);
        } catch (err) {
            console.error(err);
            updateStatus('Error: Save failed');
        }
    });

    let debouncerTimer;

    async function autoSave() {
        const currentText = textarea.value;
        if (currentText === lastSavedText) return;

        try {
            await window.electronAPI.saveNote(currentText);
            lastSavedText = currentText;
            const now = new Date().toLocaleTimeString();
            if (statusEl) statusEl.textContent = ` auto saved at ${now}`;
        } catch (err) {
            console.error('Auto-save failed', err);
            if(statusEl) statusEl.textContent = 'Auto-save error ';
        }
    }

    textarea.addEventListener('input', () => {
        updateStatus('Typing...');
        clearTimeout(debouncerTimer);
        debouncerTimer = setTimeout(autoSave, 5000);
    });
});window.addEventListener('DOMContentLoaded', async () => {
    const textarea = document.getElementById('note');
    const saveBtn = document.getElementById('save');
    const statusEl = document.getElementById('status');

    const savedNote = await window.electronAPI.loadNote() || "";
    textarea.value = savedNote;
    let lastSavedText = textarea.value;

    const updateStatus = (msg, autoClear = false) => {
        if (!statusEl) return;
        statusEl.textContent = msg;
        if (autoClear) {
            setTimeout(() => {
                if (statusEl.textContent === msg) statusEl.textContent = 'Ready';
            }, 3000);
        }
    };

    saveBtn.addEventListener('click', async () => {
        try {
            updateStatus('Saving...');
            await window.electronAPI.saveNote(textarea.value);
            lastSavedText = textarea.value;
            updateStatus('Saved successfully!', true);
        } catch (err) {
            console.error(err);
            updateStatus('Error: Save failed');
        }
    });

    let debouncerTimer;

    async function autoSave() {
        const currentText = textarea.value;
        if (currentText === lastSavedText) return;

        try {
            await window.electronAPI.saveNote(currentText);
            lastSavedText = currentText;
            const now = new Date().toLocaleTimeString();
            if (statusEl) statusEl.textContent = ` auto saved at ${now}`;
        } catch (err) {
            console.error('Auto-save failed', err);
            if(statusEl) statusEl.textContent = 'Auto-save error ';
        }
    }

    textarea.addEventListener('input', () => {
        updateStatus('Typing...');
        clearTimeout(debouncerTimer);
        debouncerTimer = setTimeout(autoSave, 5000);
    });
});