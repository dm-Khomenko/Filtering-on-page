async function loadCardsData(url = './cardsStore.json') {
    try {
        const res = await fetch(url);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        return Array.isArray(data) ? data : [];
    } catch (err) {
        console.error('Error with loading JSON:', err);
        return [];
    }
}

document.addEventListener('DOMContentLoaded', async () => {
    const data = await loadCardsData('./cardsStore.json');
    new FilterItems('nav', data);
});

class FilterItems {
    constructor(navSelector, items = []) {
        this.nav = document.querySelector(navSelector);
        this.items = Array.isArray(items) ? items : [];
        if (!this.nav) return;
        this.links = Array.from(this.nav.querySelectorAll('.filter-item'));
        this.cardContainer = document.querySelector('.cards');
        this.init();
    }

    init() {
        this.setActiveElement();
        const activeLink = this.nav.querySelector('.filter-item.active');
        const initialFilter = activeLink ? activeLink.dataset.foxtype : null;
        const filtered = this.getFilteredData(initialFilter);
        this.renderCards(filtered);
    }

    setActiveElement() {
        this.links.forEach(link => {
            link.addEventListener('click', (event) => {
                if (link.tagName.toLowerCase() === 'a') event.preventDefault();

                const prev = this.nav.querySelector('.filter-item.active');
                if (prev && prev !== link) prev.classList.remove('active');
                link.classList.add('active');

                const filterClass = link.dataset.foxtype;
                this.filtering(filterClass);
            });
        });
    }

    filtering(filterClass) {
        const filtered = this.getFilteredData(filterClass);
        this.renderCards(filtered);
    }

    getFilteredData(filterClass) {
        if (!filterClass || filterClass === 'all') return this.items.slice();
        return this.items.filter(item => item.type === filterClass);
    }

    renderCards(arr = []) {
        if (!this.cardContainer) return;
        this.cardContainer.innerHTML = '';

        const fragment = document.createDocumentFragment();
        arr.forEach(card => {
            const wrapper = document.createElement('div');
            wrapper.className = `card ${card.type}`;
            wrapper.innerHTML = `
                <div class="image-container">
                    <img src="${card.img}" alt="Card with a ${card.type}" class="card-img"/>
                </div>
                <div class="card-text-content">
                    <div class="card-title">
                        <h2 class="title-text">${card.title}</h2>
                    </div>
                    <p class="card-description">${card.description || ''}</p>
                    <a href="#" class="read-more-link">Read more &gt;&gt;</a>
                </div>
            `;
            fragment.appendChild(wrapper);
        });
        this.cardContainer.appendChild(fragment);
    }
}