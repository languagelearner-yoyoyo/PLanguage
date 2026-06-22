const languages = [
  { name: 'Japanese', level: 'Intermediate', emoji: '🗾', status: 'Active' },
  { name: 'English', level: 'Beginner', emoji: '🌍', status: 'Active' }
];

const feedPosts = [
  {
    author: 'Mika',
    privacy: 'Public',
    caption: '今日、日本語で日記を書きました。とても楽しかったです！',
    captionEnglish: 'Today I wrote a journal in Japanese. It was very fun!',
    aiComment: 'Great job! Your Japanese is clear and natural. Keep going with the same energy!',
    likes: 34,
    comments: 4,
    language: 'Japanese'
  },
  {
    author: 'Alex',
    privacy: 'Private',
    caption: 'I practiced shadowing with a native speaker. It helped my pronunciation a lot.',
    captionEnglish: 'I practiced shadowing with a native speaker. It helped my pronunciation a lot.',
    aiComment: 'Nice practice! One suggestion: keep your phrasing smooth by matching the speaker’s rhythm.',
    likes: 19,
    comments: 2,
    language: 'English'
  }
];

const practiceItems = [
  {
    title: 'Today’s Shadowing',
    description: 'Repeat the native Japanese phrase immediately after listening.',
    type: 'Shadowing',
    language: 'Japanese'
  },
  {
    title: 'English Dictation',
    description: 'Listen carefully and type the sentence you hear.',
    type: 'Dictation',
    language: 'English'
  }
];

function showSection(section) {
  const sections = document.querySelectorAll('[data-section]');
  sections.forEach((item) => {
    item.hidden = item.dataset.section !== section;
  });
  document.querySelectorAll('.nav-item').forEach((button) => {
    const label = button.textContent.toLowerCase();
    button.classList.toggle('active', label.includes(section));
  });
}

function buildLanguageList() {
  const list = document.getElementById('language-list');
  list.innerHTML = '';
  languages.forEach((language) => {
    const item = document.createElement('div');
    item.className = 'language-pill';
    item.innerHTML = `
      <span>${language.emoji} ${language.name}</span>
      <span class="badge-pill">${language.level}</span>
    `;
    list.appendChild(item);
  });
}

function buildFeed() {
  const feed = document.getElementById('feed');
  feed.innerHTML = '';
  feedPosts.forEach((post, idx) => {
    const card = document.createElement('article');
    card.className = 'post-card';
    card.innerHTML = `
      <div class="post-header">
        <div>
          <strong>${post.author}</strong>
          <p>${post.privacy} • ${post.language}</p>
        </div>
        <span class="badge-pill">${post.privacy}</span>
      </div>
      <div class="post-content">
        <p class="post-caption">${post.caption}</p>
        <p class="post-caption">${post.captionEnglish}</p>
      </div>
      <div class="comment-suggestion">${post.aiComment}</div>
      <div class="post-actions">
        <button onclick="likeFeed(${idx})">❤️ <span id="likes-${idx}">${post.likes}</span></button>
        <button onclick="commentFeed(${idx})">💬 <span id="comments-${idx}">${post.comments}</span></button>
      </div>
    `;
    feed.appendChild(card);
  });
}

function buildPracticeList() {
  const practiceList = document.getElementById('practice-list');
  practiceList.innerHTML = '';
  practiceItems.forEach((item, idx) => {
    const card = document.createElement('div');
    card.className = 'practice-card';
    card.innerHTML = `
      <div>
        <p class="eyebrow">${item.type}</p>
        <h4>${item.title}</h4>
      </div>
      <p>${item.description}</p>
      <button class="button secondary" onclick="startPractice(${idx}, '${item.type}', '${item.language}')">Start ${item.type}</button>
    `;
    practiceList.appendChild(card);
  });
}

function init() {
  buildLanguageList();
  buildFeed();
  buildPracticeList();
  showSection('home');
}

function likeFeed(idx) {
  feedPosts[idx].likes++;
  document.getElementById(`likes-${idx}`).textContent = feedPosts[idx].likes;
}

function commentFeed(idx) {
  alert(`💬 Comment section for ${feedPosts[idx].author}'s post:\n\n"${feedPosts[idx].captionEnglish}"\n\nYou can reply here!`);
}

function startPractice(idx, type, language) {
  if (type === 'Shadowing') {
    alert(`🎧 ${language} Shadowing Practice\n\n1. Listen to the native speaker\n2. Repeat immediately after\n3. Try to match the pronunciation and intonation\n\nClick OK to start listening...`);
    alert(`Playing audio: "これはテスト文です。" (This is a test sentence.)\n\nNow it's your turn to repeat!`);
  } else if (type === 'Dictation') {
    const userInput = prompt(`🎧 ${language} Dictation\n\nYou hear:\n"I am learning languages every day."\n\nType what you heard:`);
    if (userInput) {
      alert(`Great job! Your input:\n"${userInput}"\n\nAI Feedback: Good attempt! Make sure to catch all the words carefully.`);
    }
  }
}

function toggleSetting(element) {
  const pill = element.querySelector('.pill');
  const states = { 'Public': 'Private', 'Private': 'Public', 'On': 'Off', 'Off': 'On', 'Enabled': 'Disabled', 'Disabled': 'Enabled', 'Active': 'Inactive', 'Inactive': 'Active' };
  const current = pill.textContent;
  pill.textContent = states[current] || current;
}

function createPost() {
  const caption = prompt('Write your learning caption in your target language:');
  if (caption) {
    const english = prompt('English translation:');
    if (english) {
      const newPost = {
        author: 'You',
        privacy: 'Public',
        caption: caption,
        captionEnglish: english,
        aiComment: '✨ Great post! Keep up the consistent practice. Your progress is visible!',
        likes: 0,
        comments: 0,
        language: 'Japanese'
      };
      feedPosts.unshift(newPost);
      buildFeed();
      alert('✅ Post created successfully!');
    }
  }
}

window.addEventListener('DOMContentLoaded', init);
