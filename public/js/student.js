const gradeSelect = document.getElementById('gradeSelect');
const subjectSelect = document.getElementById('subjectSelect');
const collectionsContainer = document.getElementById('collectionsContainer');

// Load Collections
async function loadCollections() {
    const gradeId = gradeSelect.value;
    const subjectId = subjectSelect.value;

    // Check selected values
    if (!gradeId || !subjectId) {
        collectionsContainer.innerHTML = `
            <div class="empty-state">
                <h5>Select Grade and Subject</h5>
                <p>Choose a grade and subject to explore available notes.</p>
            </div>
        `;
        return;
    }

    collectionsContainer.innerHTML = '<p>Loading collections...</p>';

    try {
        const response = await fetch(
            `/notes/collections?gradeId=${gradeId}&subjectId=${subjectId}`
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
            throw new Error(data.message || 'Failed to load collections');
        }

        if (data.collections.length === 0) {
            collectionsContainer.innerHTML = `
                <div class="empty-state">
                    <h5>No Collections Found</h5>
                    <p>No notes are available for this grade and subject yet.</p>
                </div>
            `;
            return;
        }

        collectionsContainer.innerHTML = data.collections.map(collection => `
            <div class="collection-card">
                <h5>${escapeHTML(collection.title)}</h5>
                <p>${escapeHTML(collection.description || 'No description available.')}</p>
            </div>
        `).join('');

    } catch (error) {
        console.error(error);

        collectionsContainer.innerHTML = `
            <div class="empty-state">
                <h5>Something Went Wrong</h5>
                <p>Unable to load collections. Please try again.</p>
            </div>
        `;
    }
}

// Escape HTML to prevent HTML injection
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    })[character]);
}

// Listen for changes
if (gradeSelect && subjectSelect && collectionsContainer) {
    gradeSelect.addEventListener('change', loadCollections);
    subjectSelect.addEventListener('change', loadCollections);
}
