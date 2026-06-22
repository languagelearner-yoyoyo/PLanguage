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
  feedPosts.forEach((post) => {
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
        <button>❤️ ${post.likes}</button>
        <button>💬 ${post.comments}</button>
      </div>
    `;
    feed.appendChild(card);
  });
}

function buildPracticeList() {
  const practiceList = document.getElementById('practice-list');
  practiceList.innerHTML = '';
  practiceItems.forEach((item) => {
    const card = document.createElement('div');
    card.className = 'practice-card';
    card.innerHTML = `
      <div>
        <p class="eyebrow">${item.type}</p>
        <h4>${item.title}</h4>
      </div>
      <p>${item.description}</p>
      <button class="button secondary">Start ${item.type}</button>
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

window.addEventListener('DOMContentLoaded', init);
