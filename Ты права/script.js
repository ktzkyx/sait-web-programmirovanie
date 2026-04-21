
function animateCounters() {
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        let current = 0;
        const increment = target / 50;
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.innerText = Math.floor(current);
                setTimeout(updateCounter, 20);
            } else {
                counter.innerText = target;
            }
        };
        updateCounter();
    });
}


document.addEventListener('DOMContentLoaded', function() {
    
    animateCounters();
    
   
    const themeBtn = document.getElementById('themeToggleBtn');
    if (themeBtn) {
        themeBtn.addEventListener('click', function() {
            document.body.classList.toggle('dark-theme');
            localStorage.setItem('darkTheme', document.body.classList.contains('dark-theme'));
        });
        if (localStorage.getItem('darkTheme') === 'true') {
            document.body.classList.add('dark-theme');
        }
    }
    
    
    const blindBtn = document.getElementById('blindModeBtn');
    if (blindBtn) {
        blindBtn.addEventListener('click', function() {
            document.body.classList.toggle('blind-mode');
            localStorage.setItem('blindMode', document.body.classList.contains('blind-mode'));
        });
        if (localStorage.getItem('blindMode') === 'true') {
            document.body.classList.add('blind-mode');
        }
    }
    
    
    const exitBtn = document.getElementById('emergencyExitBtn');
    if (exitBtn) {
        exitBtn.addEventListener('click', function() {
            window.location.href = 'https://www.google.com';
        });
    }
    
   
    const panicBtn = document.getElementById('panicBtn');
    if (panicBtn) {
        panicBtn.addEventListener('click', function() {
            const widget = document.getElementById('panicWidget');
            if (widget) widget.classList.remove('d-none');
        });
    }
    
    
    setInterval(function() {
        const alertDiv = document.getElementById('historyAlert');
        if (alertDiv) {
            alertDiv.innerHTML = '<i class="bi bi-shield-lock"></i> <strong>Напоминание безопасности:</strong> Очистите историю браузера (Ctrl+Shift+Del) <button type="button" class="btn-close" data-bs-dismiss="alert"></button>';
            alertDiv.classList.remove('d-none');
        }
    }, 120000);
});

function closePanicWidget() {
    const widget = document.getElementById('panicWidget');
    if (widget) widget.classList.add('d-none');
}


window.addBookmark = function(item) {
    let bookmarks = JSON.parse(localStorage.getItem('bookmarks') || '[]');
    if (!bookmarks.includes(item)) {
        bookmarks.push(item);
        localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
        alert('✅ Добавлено в закладки Личного кабинета');
    } else {
        alert('📌 Эта запись уже в закладках');
    }
};


window.logActivity = function(action) {
    let recent = JSON.parse(localStorage.getItem('recentActivity') || '[]');
    recent.unshift(`[${new Date().toLocaleString()}] ${action}`);
    if (recent.length > 20) recent.pop();
    localStorage.setItem('recentActivity', JSON.stringify(recent));
};

const searchDatabase = {
    pages: [
        { title: "Главная страница", url: "index.html", keywords: ["главная", "домой", "начало", "тихая гавань"], content: "Портал поддержки женщин, пострадавших от домашнего насилия" },
        { title: "Инструкции по безопасности", url: "instructions.html", keywords: ["инструкция", "как уйти", "безопасность", "план действий"], content: "4 инструкции: как безопасно собрать документы, куда звонить, план действий при угрозе жизни, как получить убежище" },
        { title: "Методички и пособия", url: "guides.html", keywords: ["методичка", "психология", "юридическая помощь", "финансы", "самооценка"], content: "4 методички: психологическая самопомощь, юридическая защита, финансовая независимость, восстановление самооценки" },
        { title: "Статьи о насилии", url: "articles.html", keywords: ["статья", "признаки насилия", "ПТСР", "права женщин", "развод", "защитное предписание"], content: "10 статей о признаках насилия, юридической помощи, ПТСР, правах женщин, разводе" },
        { title: "Видеоуроки", url: "videos.html", keywords: ["видео", "урок", "обучение", "YouTube", "психология"], content: "5 видеоуроков: как распознать абьюз, юридическая консультация, восстановление, экономическая безопасность, самозащита" },
        { title: "Реальные истории", url: "stories.html", keywords: ["история", "опыт", "пережившие", "анонимно", "выход"], content: "12 реальных анонимных историй женщин, переживших домашнее насилие" },
        { title: "Тесты на насилие", url: "tests.html", keywords: ["тест", "опрос", "диагностика", "признаки", "проверка"], content: "Пройдите тесты, чтобы понять, подвергаетесь ли вы домашнему насилию" },
        { title: "Феминистическая библиотека", url: "library.html", keywords: ["книги", "литература", "феминизм", "читать", "цветок пустыни"], content: "15 книг феминистической литературы: Цветок пустыни, Мне 10 лет и я разведена, Рассказ служанки и другие" },
        { title: "Календарь безопасности", url: "calendar.html", keywords: ["календарь", "план", "заметки", "напоминание", "дата"], content: "Планируйте важные шаги, сохраняйте заметки по датам" },
        { title: "Чат-бот поддержки", url: "chat.html", keywords: ["чат", "бот", "помощь", "консультация", "вопрос"], content: "Анонимный чат-бот отвечает на вопросы о домашнем насилии, куда звонить, как уйти" },
        { title: "Юридический калькулятор", url: "legal-calculator.html", keywords: ["калькулятор", "алименты", "расчёт", "деньги", "суд"], content: "Рассчитайте алименты на детей" },
        { title: "Проверка на слежку", url: "spy-check.html", keywords: ["слежка", "шпион", "телефон", "безопасность", "проверка"], content: "Проверьте устройство на наличие шпионского ПО" },
        { title: "Шаблон заявления в полицию", url: "police-template.html", keywords: ["заявление", "полиция", "шаблон", "образец", "скачать"], content: "Редактируемый шаблон заявления в полицию с возможностью скачать PDF и DOC" },
        { title: "Помощь юриста", url: "lawyers.html", keywords: ["юрист", "адвокат", "консультация", "бесплатно", "помощь"], content: "Список юристов с рейтингами, стажем и анонимными отзывами пострадавших" },
        { title: "Личный кабинет", url: "profile.html", keywords: ["личный кабинет", "профиль", "закладки", "вход", "настройки"], content: "Вход с маскировкой, закладки, история действий" }
    ]
};

window.searchSite = function(event) {
    if (event) event.preventDefault();
    
    const query = document.getElementById('searchInput').value.toLowerCase().trim();
    if (!query) {
        alert('Введите поисковый запрос');
        return false;
    }
    
    const results = [];
    
    for (const page of searchDatabase.pages) {
        let score = 0;
        let matchedFields = [];
        
        
        if (page.title.toLowerCase().includes(query)) {
            score += 10;
            matchedFields.push('заголовок');
        }
        
        
        if (page.keywords.some(kw => kw.includes(query) || query.includes(kw))) {
            score += 5;
            matchedFields.push('ключевые слова');
        }
        
        
        if (page.content.toLowerCase().includes(query)) {
            score += 3;
            matchedFields.push('содержание');
        }
        
        if (score > 0) {
            results.push({
                ...page,
                score: score,
                matchedFields: matchedFields
            });
        }
    }
    
    
    results.sort((a, b) => b.score - a.score);
    
    
    showSearchResults(query, results);
    
    return false;
};

function showSearchResults(query, results) {
    const modalBody = document.getElementById('searchResultsBody');
    
    if (results.length === 0) {
        modalBody.innerHTML = `
            <div class="text-center py-5">
                <i class="bi bi-emoji-frown fs-1 text-muted"></i>
                <p class="mt-3">По запросу <strong>"${query}"</strong> ничего не найдено</p>
                <p class="text-muted">Попробуйте изменить запрос или посмотреть:<br>
                <a href="instructions.html">Инструкции</a> • 
                <a href="articles.html">Статьи</a> • 
                <a href="lawyers.html">Помощь юриста</a>
                </p>
            </div>
        `;
    } else {
        let resultsHtml = `
            <div class="mb-3">
                <strong>🔍 Результаты поиска по запросу "${query}":</strong> найдено ${results.length} страниц
            </div>
            <div class="list-group">
        `;
        
        for (const result of results) {
            resultsHtml += `
                <a href="${result.url}" class="list-group-item list-group-item-action">
                    <div class="d-flex w-100 justify-content-between">
                        <h5 class="mb-1"><i class="bi bi-file-text"></i> ${result.title}</h5>
                        <small class="text-muted">релевантность: ${result.score}</small>
                    </div>
                    <p class="mb-1 small">${result.content.substring(0, 100)}...</p>
                    <small class="text-primary">Найдено в: ${result.matchedFields.join(', ')}</small>
                </a>
            `;
        }
        
        resultsHtml += `</div>`;
        modalBody.innerHTML = resultsHtml;
    }
    
    new bootstrap.Modal(document.getElementById('searchResultsModal')).show();
}


document.addEventListener('keydown', function(e) {
    if (e.ctrlKey && e.key === 'k') {
        e.preventDefault();
        document.getElementById('searchInput').focus();
    }
});