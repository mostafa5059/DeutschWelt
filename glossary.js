document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("glossary-container");
    const searchInput = document.getElementById("search-input");
    const filterBtns = document.querySelectorAll(".filter-btn");
    const noResults = document.getElementById("no-results");

    let currentFilter = "all";
    let currentSearch = "";

    // دالة عرض الكلمات
    function renderGlossary() {
        container.innerHTML = "";
        let count = 0;

        GLOSSARY_DATA.forEach(item => {
            // 1. فلترة حسب النوع
            if (currentFilter !== "all") {
                if (currentFilter === "Andere" && ["Nomen", "Verb", "Adjektiv"].includes(item.type)) return;
                if (currentFilter !== "Andere" && item.type !== currentFilter) return;
            }

            // 2. فلترة حسب البحث
            const searchLower = currentSearch.toLowerCase();
            const wordMatch = item.word.toLowerCase().includes(searchLower);
            const translationMatch = item.translation.includes(searchLower);
            
            if (currentSearch && !wordMatch && !translationMatch) return;

            // 3. إنشاء بطاقة الكلمة
            const card = document.createElement("div");
            card.className = "glossary-card";

            // رأس البطاقة (أداة التعريف + الكلمة)
            let headerHTML = `<div class="card-header"><div class="german-word">`;
            
            if (item.type === "Nomen" && item.article) {
                headerHTML += `<span class="article ${item.article}">${item.article}</span> `;
            }
            headerHTML += `${item.word}</div>`;

            // نوع الكلمة (أيقونة صغيرة)
            let icon = "📝";
            if (item.type === "Verb") icon = "🏃";
            if (item.type === "Adjektiv") icon = "🎨";
            headerHTML += `<div title="${item.type}">${icon}</div></div>`;
            
            card.innerHTML = headerHTML;

            // تفاصيل الكلمة (الجمع، التصريف، الماضي)
            let detailsHTML = `<div class="word-details">`;
            let hasDetails = false;

            if (item.plural) {
                detailsHTML += `<span><span class="label">الجمع:</span> ${item.plural}</span>`;
                hasDetails = true;
            }
            if (item.conj) {
                detailsHTML += `<span><span class="label">التصريف (هو/هي):</span> ${item.conj}</span>`;
                hasDetails = true;
            }
            if (item.past) {
                detailsHTML += `<span><span class="label">الماضي:</span> ${item.past}</span>`;
                hasDetails = true;
            }
            detailsHTML += `</div>`;
            
            if (hasDetails) card.innerHTML += detailsHTML;

            // الترجمة العربية ورقم الدرس
            card.innerHTML += `
                <div class="arabic-translation">${item.translation}</div>
                <div class="lesson-badge">الدرس: ${item.lesson || '-'}</div>
            `;

            container.appendChild(card);
            count++;
        });

        // إظهار رسالة في حال عدم وجود نتائج
        if (count === 0) {
            noResults.style.display = "block";
        } else {
            noResults.style.display = "none";
        }
    }

    // حدث البحث الفوري
    searchInput.addEventListener("input", (e) => {
        currentSearch = e.target.value.trim();
        renderGlossary();
    });

    // حدث أزرار الفلترة
    filterBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            filterBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            currentFilter = btn.getAttribute("data-filter");
            renderGlossary();
        });
    });

    // العرض الأولي
    renderGlossary();
});
