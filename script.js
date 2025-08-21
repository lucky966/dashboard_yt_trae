// DOM Elements
const channelForm = document.getElementById('channel-form');
const channelNameInput = document.getElementById('channel-name');
const channelUrlInput = document.getElementById('channel-url');
const channelNicheInput = document.getElementById('channel-niche');
const channelsContainer = document.getElementById('channels-container');
const submitBtn = document.getElementById('submit-btn');
const cancelBtn = document.getElementById('cancel-btn');
const editIdInput = document.getElementById('edit-id');
const searchInput = document.getElementById('search-input');
const filterNiche = document.getElementById('filter-niche');

// Channel Class
class ChannelManager {
    constructor() {
        this.channels = JSON.parse(localStorage.getItem('youtubeChannels')) || [];
        // Initialize content for each channel if not exists
        this.channels.forEach(channel => {
            if (!channel.contents) {
                channel.contents = [];
            }
        });
        this.saveChannels();
    }

    // Save channels to localStorage
    saveChannels() {
        localStorage.setItem('youtubeChannels', JSON.stringify(this.channels));
    }

    // Add a new channel
    addChannel(channel) {
        channel.id = Date.now().toString();
        channel.contents = [];
        this.channels.push(channel);
        this.saveChannels();
        return channel;
    }

    // Delete a channel
    deleteChannel(id) {
        this.channels = this.channels.filter(channel => channel.id !== id);
        this.saveChannels();
    }

    // Update a channel
    updateChannel(updatedChannel) {
        this.channels = this.channels.map(channel => {
            if (channel.id === updatedChannel.id) {
                // Preserve contents when updating channel
                updatedChannel.contents = channel.contents || [];
                return updatedChannel;
            }
            return channel;
        });
        this.saveChannels();
    }

    // Get all channels
    getChannels() {
        return this.channels;
    }

    // Get a channel by ID
    getChannelById(id) {
        return this.channels.find(channel => channel.id === id);
    }

    // Filter channels by search term and niche
    filterChannels(searchTerm, niche) {
        return this.channels.filter(channel => {
            const matchesSearch = channel.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                channel.url.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesNiche = niche === '' || channel.niche === niche;
            return matchesSearch && matchesNiche;
        });
    }

    // Content Management Methods
    addContent(channelId, content) {
        const channel = this.getChannelById(channelId);
        if (channel) {
            content.id = Date.now().toString();
            if (!channel.contents) {
                channel.contents = [];
            }
            channel.contents.push(content);
            this.saveChannels();
            return content;
        }
        return null;
    }

    updateContent(channelId, updatedContent) {
        const channel = this.getChannelById(channelId);
        if (channel && channel.contents) {
            channel.contents = channel.contents.map(content => 
                content.id === updatedContent.id ? updatedContent : content
            );
            this.saveChannels();
            return updatedContent;
        }
        return null;
    }

    deleteContent(channelId, contentId) {
        const channel = this.getChannelById(channelId);
        if (channel && channel.contents) {
            channel.contents = channel.contents.filter(content => content.id !== contentId);
            this.saveChannels();
            return true;
        }
        return false;
    }

    getChannelContents(channelId) {
        const channel = this.getChannelById(channelId);
        return channel && channel.contents ? channel.contents : [];
    }

    filterContentsByDate(channelId, date) {
        const channel = this.getChannelById(channelId);
        if (!channel || !channel.contents) return [];
        
        if (!date) return channel.contents;
        
        return channel.contents.filter(content => {
            return content.uploadDate === date;
        });
    }
}

// Initialize Channel Manager
const channelManager = new ChannelManager();

// Generate YouTube related URLs
function generateYouTubeUrls(channelUrl) {
    // Extract channel ID or handle from URL
    let channelId = '';
    let channelHandle = '';
    
    if (channelUrl.includes('/channel/')) {
        channelId = channelUrl.split('/channel/')[1].split('/')[0];
    } else if (channelUrl.includes('/c/') || channelUrl.includes('/@')) {
        // For custom URLs or handles, we'll just use the main URL
        channelHandle = channelUrl;
    } else {
        // Default to the provided URL
        channelHandle = channelUrl;
    }

    return {
        channel: channelUrl,
        studio: 'https://studio.youtube.com' + (channelId ? `/channel/${channelId}` : ''),
        analytics: 'https://studio.youtube.com/analytics' + (channelId ? `/channel/${channelId}` : ''),
        dashboard: 'https://studio.youtube.com/channel/' + (channelId || '') + '/dashboard'
    };
}

// Render a single channel card
function renderChannelCard(channel) {
    const urls = generateYouTubeUrls(channel.url);
    
    const cardElement = document.createElement('div');
    cardElement.classList.add('channel-card');
    cardElement.dataset.id = channel.id;
    
    // Create today's date in YYYY-MM-DD format for the date filter
    const today = new Date();
    const formattedToday = today.toISOString().split('T')[0];
    
    cardElement.innerHTML = `
        <div class="card-actions">
            <button class="edit-btn" data-id="${channel.id}" title="Edit Channel">
                <i class="fas fa-edit"></i>
            </button>
            <button class="delete-btn" data-id="${channel.id}" title="Delete Channel">
                <i class="fas fa-trash"></i>
            </button>
        </div>
        <div class="channel-header">
            <div>
                <h3 class="channel-name">${channel.name}</h3>
                <p class="channel-url">${channel.url}</p>
                <span class="channel-niche niche-${channel.niche}">${channel.niche}</span>
            </div>
        </div>
        <div class="channel-actions">
            <a href="${urls.channel}" class="action-btn btn-channel" target="_blank">
                <i class="fab fa-youtube"></i> Channel
            </a>
            <a href="${urls.studio}" class="action-btn btn-studio" target="_blank">
                <i class="fas fa-video"></i> Studio
            </a>
            <a href="${urls.analytics}" class="action-btn btn-analytics" target="_blank">
                <i class="fas fa-chart-bar"></i> Analytics
            </a>
            <a href="${urls.dashboard}" class="action-btn btn-dashboard" target="_blank">
                <i class="fas fa-tachometer-alt"></i> Dashboard
            </a>
        </div>
        <div class="content-funnel">
            <div class="content-funnel-header">
                <h4><i class="fas fa-list"></i> Content Funnel</h4>
                <button class="add-content-btn" data-channel-id="${channel.id}" data-channel-name="${channel.name}">
                    <i class="fas fa-plus"></i> Add Content
                </button>
            </div>
            <div class="content-filter">
                <label for="content-date-filter-${channel.id}">Filter by date:</label>
                <input type="date" id="content-date-filter-${channel.id}" class="content-date-filter" data-channel-id="${channel.id}" value="${formattedToday}">
                <button class="clear-date-filter" data-channel-id="${channel.id}"><i class="fas fa-times"></i> Clear</button>
            </div>
            <div class="content-list" id="content-list-${channel.id}">
                <!-- Content items will be added here dynamically -->
            </div>
        </div>
    `;
    
    // Add event listener for date filter
    setTimeout(() => {
        const dateFilter = cardElement.querySelector(`#content-date-filter-${channel.id}`);
        if (dateFilter) {
            dateFilter.addEventListener('change', (e) => {
                const channelId = e.target.dataset.channelId;
                const date = e.target.value;
                renderChannelContents(channelId, date);
            });
        }
        
        const clearDateBtn = cardElement.querySelector(`.clear-date-filter[data-channel-id="${channel.id}"]`);
        if (clearDateBtn) {
            clearDateBtn.addEventListener('click', () => {
                const channelId = clearDateBtn.dataset.channelId;
                const dateFilter = document.querySelector(`#content-date-filter-${channelId}`);
                dateFilter.value = '';
                renderChannelContents(channelId);
            });
        }
        
        // Render contents for this channel
        renderChannelContents(channel.id);
    }, 0);
    
    return cardElement;
}

// Render all channels
function renderChannels(channels = channelManager.getChannels()) {
    channelsContainer.innerHTML = '';
    
    if (channels.length === 0) {
        channelsContainer.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-folder-open"></i>
                <p>No channels added yet. Add your first YouTube channel above!</p>
            </div>
        `;
        return;
    }
    
    channels.forEach(channel => {
        const cardElement = renderChannelCard(channel);
        channelsContainer.appendChild(cardElement);
    });
}

// Handle form submission
channelForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const channelName = channelNameInput.value.trim();
    const channelUrl = channelUrlInput.value.trim();
    const channelNiche = channelNicheInput.value;
    const editId = editIdInput.value;
    
    if (!channelName || !channelUrl || !channelNiche) {
        alert('Please fill in all fields');
        return;
    }
    
    // Validate URL format
    if (!channelUrl.includes('youtube.com') && !channelUrl.includes('youtu.be')) {
        alert('Please enter a valid YouTube URL');
        return;
    }
    
    if (editId) {
        // Update existing channel
        const updatedChannel = {
            id: editId,
            name: channelName,
            url: channelUrl,
            niche: channelNiche
        };
        
        channelManager.updateChannel(updatedChannel);
        submitBtn.textContent = 'Add Channel';
        cancelBtn.style.display = 'none';
    } else {
        // Add new channel
        const newChannel = {
            name: channelName,
            url: channelUrl,
            niche: channelNiche
        };
        
        channelManager.addChannel(newChannel);
    }
    
    // Reset form
    channelForm.reset();
    editIdInput.value = '';
    
    // Re-render channels
    applyFilters();
});

// Handle cancel button click
cancelBtn.addEventListener('click', () => {
    channelForm.reset();
    editIdInput.value = '';
    submitBtn.textContent = 'Add Channel';
    cancelBtn.style.display = 'none';
});

// Handle edit and delete buttons
channelsContainer.addEventListener('click', (e) => {
    // Edit button clicked
    if (e.target.closest('.edit-btn')) {
        const channelId = e.target.closest('.edit-btn').dataset.id;
        const channel = channelManager.getChannelById(channelId);
        
        // Populate form with channel data
        channelNameInput.value = channel.name;
        channelUrlInput.value = channel.url;
        channelNicheInput.value = channel.niche;
        editIdInput.value = channel.id;
        
        // Update button text and show cancel button
        submitBtn.textContent = 'Update Channel';
        cancelBtn.style.display = 'block';
        
        // Scroll to form
        document.querySelector('.form-section').scrollIntoView({ behavior: 'smooth' });
    }
    
    // Delete button clicked
    if (e.target.closest('.delete-btn')) {
        const channelId = e.target.closest('.delete-btn').dataset.id;
        const channel = channelManager.getChannelById(channelId);
        
        if (confirm(`Are you sure you want to delete ${channel.name}?`)) {
            channelManager.deleteChannel(channelId);
            applyFilters();
        }
    }
});

// Handle search and filter
function applyFilters() {
    const searchTerm = searchInput.value.trim();
    const nicheFilter = filterNiche.value;
    
    const filteredChannels = channelManager.filterChannels(searchTerm, nicheFilter);
    renderChannels(filteredChannels);
}

searchInput.addEventListener('input', applyFilters);
filterNiche.addEventListener('change', applyFilters);

// Render channel contents
function renderChannelContents(channelId, filterDate = null) {
    const contentList = document.getElementById(`content-list-${channelId}`);
    if (!contentList) return;
    
    const contents = filterDate 
        ? channelManager.filterContentsByDate(channelId, filterDate)
        : channelManager.getChannelContents(channelId);
    
    contentList.innerHTML = '';
    
    if (contents.length === 0) {
        contentList.innerHTML = `
            <div class="empty-state">
                <p>No content ideas added yet. Add your first content idea!</p>
            </div>
        `;
        return;
    }
    
    // Sort contents by upload date (newest first)
    contents.sort((a, b) => new Date(b.uploadDate) - new Date(a.uploadDate));
    
    contents.forEach(content => {
        const contentElement = document.createElement('div');
        contentElement.classList.add('content-item');
        contentElement.dataset.id = content.id;
        
        // Format date for display
        const uploadDate = new Date(content.uploadDate);
        const formattedDate = uploadDate.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
        
        // Create tag elements
        const tagsHtml = content.tags
            ? content.tags.split(',').map(tag => `<span class="content-tag">${tag.trim()}</span>`).join('')
            : '';
        
        contentElement.innerHTML = `
            <div class="content-item-header">
                <h4 class="content-item-title">${content.title}</h4>
                <span class="content-item-date">${formattedDate}</span>
            </div>
            <p class="content-item-description">${content.description}</p>
            <div class="content-item-tags">
                ${tagsHtml}
            </div>
            <div class="content-item-actions">
                <button class="content-edit-btn" data-channel-id="${channelId}" data-content-id="${content.id}">
                    <i class="fas fa-edit"></i> Edit
                </button>
                <button class="content-delete-btn" data-channel-id="${channelId}" data-content-id="${content.id}">
                    <i class="fas fa-trash"></i> Delete
                </button>
            </div>
        `;
        
        contentList.appendChild(contentElement);
    });
    
    // Add event listeners for edit and delete buttons
    const editButtons = contentList.querySelectorAll('.content-edit-btn');
    const deleteButtons = contentList.querySelectorAll('.content-delete-btn');
    
    editButtons.forEach(button => {
        button.addEventListener('click', handleContentEdit);
    });
    
    deleteButtons.forEach(button => {
        button.addEventListener('click', handleContentDelete);
    });
}

// Modal Elements
const contentModal = document.getElementById('content-modal');
const modalChannelName = document.getElementById('modal-channel-name');
const contentForm = document.getElementById('content-form');
const contentChannelId = document.getElementById('content-channel-id');
const contentEditId = document.getElementById('content-edit-id');
const contentTitle = document.getElementById('content-title');
const contentDescription = document.getElementById('content-description');
const contentTags = document.getElementById('content-tags');
const contentUploadDate = document.getElementById('content-upload-date');
const contentSubmitBtn = document.getElementById('content-submit-btn');
const contentCancelBtn = document.getElementById('content-cancel-btn');
const closeModal = document.querySelector('.close-modal');

// Character count elements
const titleCharCount = document.getElementById('title-char-count');
const descriptionCharCount = document.getElementById('description-char-count');

// Update character count
function updateCharCount(input, countElement, maxLength) {
    const currentLength = input.value.length;
    countElement.textContent = `${currentLength}/${maxLength}`;
    
    // Change color if approaching limit
    if (currentLength >= maxLength * 0.9) {
        countElement.style.color = '#f44336';
    } else {
        countElement.style.color = '#666';
    }
}

// Add input event listeners for character counting
contentTitle.addEventListener('input', () => {
    updateCharCount(contentTitle, titleCharCount, 100);
});

contentDescription.addEventListener('input', () => {
    updateCharCount(contentDescription, descriptionCharCount, 5000);
});

// Show modal
function showContentModal(channelId, channelName, contentId = null) {
    // Reset form
    contentForm.reset();
    contentEditId.value = '';
    contentSubmitBtn.textContent = 'Add Content';
    
    // Reset character counts
    titleCharCount.textContent = '0/100';
    titleCharCount.style.color = '#666';
    descriptionCharCount.textContent = '0/5000';
    descriptionCharCount.style.color = '#666';
    
    // Set channel info
    contentChannelId.value = channelId;
    modalChannelName.textContent = channelName;
    
    // If editing existing content
    if (contentId) {
        const channel = channelManager.getChannelById(channelId);
        const content = channel.contents.find(c => c.id === contentId);
        
        if (content) {
            contentTitle.value = content.title;
            contentDescription.value = content.description;
            contentTags.value = content.tags || '';
            contentUploadDate.value = content.uploadDate;
            contentEditId.value = contentId;
            contentSubmitBtn.textContent = 'Update Content';
            
            // Update character counts for existing content
            updateCharCount(contentTitle, titleCharCount, 100);
            updateCharCount(contentDescription, descriptionCharCount, 5000);
        }
    } else {
        // Set default upload date to today
        const today = new Date();
        const formattedDate = today.toISOString().split('T')[0];
        contentUploadDate.value = formattedDate;
    }
    
    // Show modal
    contentModal.style.display = 'block';
}

// Close modal
function closeContentModal() {
    contentModal.style.display = 'none';
}

// Handle add content button click
function handleAddContent(e) {
    const channelId = e.currentTarget.dataset.channelId;
    const channelName = e.currentTarget.dataset.channelName;
    showContentModal(channelId, channelName);
}

// Handle content edit button click
function handleContentEdit(e) {
    const channelId = e.currentTarget.dataset.channelId;
    const contentId = e.currentTarget.dataset.contentId;
    const channel = channelManager.getChannelById(channelId);
    
    showContentModal(channelId, channel.name, contentId);
}

// Handle content delete button click
function handleContentDelete(e) {
    const channelId = e.currentTarget.dataset.channelId;
    const contentId = e.currentTarget.dataset.contentId;
    const channel = channelManager.getChannelById(channelId);
    const content = channel.contents.find(c => c.id === contentId);
    
    if (confirm(`Are you sure you want to delete "${content.title}"?`)) {
        channelManager.deleteContent(channelId, contentId);
        renderChannelContents(channelId);
    }
}

// Handle content form submission
contentForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const channelId = contentChannelId.value;
    const contentId = contentEditId.value;
    const title = contentTitle.value.trim();
    const description = contentDescription.value.trim();
    const tags = contentTags.value.trim();
    const uploadDate = contentUploadDate.value;
    
    if (!title || !description || !uploadDate) {
        alert('Please fill in all required fields');
        return;
    }
    
    const contentData = {
        title,
        description,
        tags,
        uploadDate
    };
    
    if (contentId) {
        // Update existing content
        contentData.id = contentId;
        channelManager.updateContent(channelId, contentData);
    } else {
        // Add new content
        channelManager.addContent(channelId, contentData);
    }
    
    // Close modal and refresh content list
    closeContentModal();
    renderChannelContents(channelId);
});

// Close modal when clicking the close button or cancel button
closeModal.addEventListener('click', closeContentModal);
contentCancelBtn.addEventListener('click', closeContentModal);

// Close modal when clicking outside the modal content
window.addEventListener('click', (e) => {
    if (e.target === contentModal) {
        closeContentModal();
    }
});

// Add event delegation for add content buttons
document.addEventListener('click', (e) => {
    const addContentBtn = e.target.closest('.add-content-btn');
    if (addContentBtn) {
        e.preventDefault();
        const channelId = addContentBtn.dataset.channelId;
        const channelName = addContentBtn.dataset.channelName;
        showContentModal(channelId, channelName);
    }
});

// Initial render
renderChannels();