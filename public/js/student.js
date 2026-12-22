const gradeSelect = document.getElementById('gradeSelect');
const subjectSelect = document.getElementById('subjectSelect');
const collectionsContainer = document.getElementById('collectionsContainer');


    collectionsContainer.innerHTML = data.collections.map(collection => `
        <a
            href="/notes/collections/${collection.id}"
            class="collection-card"
        >
            <h5>${escapeHTML(collection.title)}</h5>
            <p>${escapeHTML(collection.description || 'No description available.')}</p>

            <span class="collection-link">
                View Chapters →
            </span>
        </a>
    `).join('');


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


// Load Chapters
const chaptersContainer = document.getElementById('chaptersContainer');

async function loadChapters() {
    if (!chaptersContainer || !window.currentCollectionId) {
        return;
    }

    chaptersContainer.innerHTML = '<p>Loading chapters...</p>';

    try {
        const response = await fetch(
            `/notes/collections/${window.currentCollectionId}/chapters`
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
            throw new Error(data.message || 'Failed to load chapters');
        }

        if (data.chapters.length === 0) {
            chaptersContainer.innerHTML = `
                <div class="empty-state">
                    <h5>No Chapters Found</h5>
                    <p>No published chapters are available yet.</p>
                </div>
            `;
            return;
        }

        chaptersContainer.innerHTML = data.chapters.map(chapter => `
            <div class="collection-card chapter-card">
                <span class="chapter-number">
                    Chapter ${escapeHTML(chapter.chapter_number)}
                </span>

                <h5>${escapeHTML(chapter.title)}</h5>

                <p>
                    ${escapeHTML(chapter.description || 'No description available.')}
                </p>
            </div>
        `).join('');

    } catch (error) {
        console.error(error);

        chaptersContainer.innerHTML = `
            <div class="empty-state">
                <h5>Something Went Wrong</h5>
                <p>Unable to load chapters. Please try again.</p>
            </div>
        `;
    }
}

loadChapters();

