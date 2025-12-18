// Social Media Integration

// Twitter/X Feed Integration
async function loadTwitterFeed() {
    const twitterFeed = document.getElementById('twitter-feed');
    if (!twitterFeed) return;

    // Note: Twitter API v2 requires authentication
    // For demonstration, we'll use a sample feed
    // In production, you would use Twitter API with proper authentication
    
    try {
        // Sample Twitter posts (replace with actual API call)
        const sampleTweets = [
            {
                text: "Welcome to DUHIGURE MU MIRYANGO! We're excited to launch this Performance Contract system for families in Kibungo Sector. #DuhigureMuMiryango #CommunityDevelopment",
                date: "2 hours ago",
                author: "DUHIGURE MU MIRYANGO",
                avatar: "https://via.placeholder.com/40/0066CC/FFFFFF?text=DM"
            },
            {
                text: "Families are already registering and setting their Performance Contracts. Join us in building a stronger community together! #FamilyDevelopment #Rwanda",
                date: "5 hours ago",
                author: "DUHIGURE MU MIRYANGO",
                avatar: "https://via.placeholder.com/40/0066CC/FFFFFF?text=DM"
            },
            {
                text: "Our team of Intore mu Ikoranabuhanga is ready to assist families with registration and setting up their Performance Contracts. Visit www.duhigure.rw",
                date: "1 day ago",
                author: "DUHIGURE MU MIRYANGO",
                avatar: "https://via.placeholder.com/40/0066CC/FFFFFF?text=DM"
            }
        ];

        twitterFeed.innerHTML = '';
        sampleTweets.forEach(tweet => {
            const tweetElement = createTweetElement(tweet);
            twitterFeed.appendChild(tweetElement);
        });

        // In production, use Twitter API:
        // const response = await fetch('https://api.twitter.com/2/tweets/search/recent?query=from:your_twitter_handle', {
        //     headers: {
        //         'Authorization': 'Bearer YOUR_BEARER_TOKEN'
        //     }
        // });
        // const data = await response.json();
        // Process and display tweets...

    } catch (error) {
        console.error('Error loading Twitter feed:', error);
        twitterFeed.innerHTML = '<p class="text-muted">Unable to load Twitter feed. Please try again later.</p>';
    }
}

function createTweetElement(tweet) {
    const div = document.createElement('div');
    div.className = 'social-post';
    div.style.cursor = 'pointer';
    div.onclick = function() {
        window.open('https://twitter.com/duhigure_rw', '_blank');
    };
    div.innerHTML = `
        <div class="social-post-header">
            <img src="${tweet.avatar}" alt="${tweet.author}">
            <div>
                <strong>${tweet.author}</strong>
                <div class="social-post-date">${tweet.date}</div>
            </div>
        </div>
        <div class="social-post-content">${tweet.text}</div>
        <div class="mt-2">
            <small class="text-muted"><i class="bi bi-box-arrow-up-right me-1"></i> Click to view on Twitter</small>
        </div>
    `;
    return div;
}

// Facebook Feed Integration
async function loadFacebookFeed() {
    const facebookFeed = document.getElementById('facebook-feed');
    if (!facebookFeed) return;

    // Note: Facebook Graph API requires authentication
    // For demonstration, we'll use a sample feed
    // In production, you would use Facebook Graph API with proper authentication
    
    try {
        // Sample Facebook posts (replace with actual API call)
        const samplePosts = [
            {
                message: "DUHIGURE MU MIRYANGO is now live! Families in Kibungo Sector can now register and create their Performance Contracts. This innovative system empowers families to set and achieve development goals together.",
                date: "3 hours ago",
                author: "DUHIGURE MU MIRYANGO",
                avatar: "https://via.placeholder.com/40/0066CC/FFFFFF?text=DM",
                likes: 45,
                comments: 12
            },
            {
                message: "We're proud to announce that over 50 families have already registered in the system. Thank you for your participation in this community development initiative!",
                date: "1 day ago",
                author: "DUHIGURE MU MIRYANGO",
                avatar: "https://via.placeholder.com/40/0066CC/FFFFFF?text=DM",
                likes: 78,
                comments: 23
            },
            {
                message: "Training sessions for Intore mu Ikoranabuhanga are ongoing. These dedicated volunteers will help families navigate the system and set meaningful Performance Contracts.",
                date: "2 days ago",
                author: "DUHIGURE MU MIRYANGO",
                avatar: "https://via.placeholder.com/40/0066CC/FFFFFF?text=DM",
                likes: 56,
                comments: 8
            }
        ];

        facebookFeed.innerHTML = '';
        samplePosts.forEach(post => {
            const postElement = createFacebookPostElement(post);
            facebookFeed.appendChild(postElement);
        });

        // In production, use Facebook Graph API:
        // const response = await fetch('https://graph.facebook.com/v18.0/YOUR_PAGE_ID/posts?access_token=YOUR_ACCESS_TOKEN');
        // const data = await response.json();
        // Process and display posts...

    } catch (error) {
        console.error('Error loading Facebook feed:', error);
        facebookFeed.innerHTML = '<p class="text-muted">Unable to load Facebook feed. Please try again later.</p>';
    }
}

function createFacebookPostElement(post) {
    const div = document.createElement('div');
    div.className = 'social-post';
    div.style.cursor = 'pointer';
    div.onclick = function() {
        window.open('https://facebook.com/duhigure.rw', '_blank');
    };
    div.innerHTML = `
        <div class="social-post-header">
            <img src="${post.avatar}" alt="${post.author}">
            <div>
                <strong>${post.author}</strong>
                <div class="social-post-date">${post.date}</div>
            </div>
        </div>
        <div class="social-post-content">${post.message}</div>
        <div class="mt-2 d-flex justify-content-between align-items-center">
            <div>
                <span class="text-muted me-3"><i class="bi bi-heart-fill text-danger"></i> ${post.likes}</span>
                <span class="text-muted"><i class="bi bi-chat-fill"></i> ${post.comments}</span>
            </div>
            <small class="text-muted"><i class="bi bi-box-arrow-up-right me-1"></i> Click to view on Facebook</small>
        </div>
    `;
    return div;
}

// Load feeds when page loads
document.addEventListener('DOMContentLoaded', function() {
    loadTwitterFeed();
    loadFacebookFeed();
    
    // Refresh feeds every 5 minutes
    setInterval(() => {
        loadTwitterFeed();
        loadFacebookFeed();
    }, 300000); // 5 minutes
});

