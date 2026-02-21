const restaurants = [
    {
        id: 1,
        name: "옛날손칼국수",
        category: "한식",
        location: "서울 마포구",
        description: "손으로 직접 뽑은 칼국수와 만두가 일품인 동네 맛집.",
        rating: 4.8,
        emoji: "🍜"
    },
    {
        id: 2,
        name: "스시오마카세",
        category: "일식",
        location: "서울 강남구",
        description: "신선한 재료와 정갈한 오마카세로 유명한 스시 전문점.",
        rating: 4.9,
        emoji: "🍣"
    },
    {
        id: 3,
        name: "마라탕천국",
        category: "중식",
        location: "서울 신촌",
        description: "얼큰한 마라탕과 꿔바로우가 단골 메뉴입니다.",
        rating: 4.6,
        emoji: "🥘"
    },
    {
        id: 4,
        name: "파스타하우스",
        category: "양식",
        location: "서울 이태원",
        description: "정통 이탈리안 파스타와 와인을 즐길 수 있는 분위기 좋은 곳.",
        rating: 4.5,
        emoji: "🍝"
    },
    {
        id: 5,
        name: "커피한스푼",
        category: "카페",
        location: "서울 성수동",
        description: "로스팅부터 직접 하는 브루잉 카페, 디저트도 훌륭해요.",
        rating: 4.7,
        emoji: "☕"
    },
    {
        id: 6,
        name: "할머니손맛",
        category: "한식",
        location: "서울 종로",
        description: "된장찌개와 반찬이 정갈한 한정식 스타일 한식당.",
        rating: 4.8,
        emoji: "🥢"
    },
    {
        id: 7,
        name: "라멘진",
        category: "일식",
        location: "서울 홍대",
        description: "진한 돈코츠 라멘과 차슈가 인기인 라멘 전문점.",
        rating: 4.7,
        emoji: "🍜"
    },
    {
        id: 8,
        name: "짬뽕나라",
        category: "중식",
        location: "서울 건대",
        description: "얼큰한 짬뽕과 짜장면이 맛있는 중화요리 전문.",
        rating: 4.4,
        emoji: "🍲"
    },
    {
        id: 9,
        name: "브런치앤와인",
        category: "양식",
        location: "서울 연남동",
        description: "브런치와 와인을 함께 즐길 수 있는 캐주얼 다이닝.",
        rating: 4.6,
        emoji: "🥂"
    },
    {
        id: 10,
        name: "떡볶이앤순대",
        category: "분식",
        location: "서울 신당동",
        description: "매콤달콤 떡볶이와 오뎅, 순대가 일품인 분식집.",
        rating: 4.5,
        emoji: "🍢"
    },
    {
        id: 11,
        name: "삼겹살명가",
        category: "한식",
        location: "서울 망원동",
        description: "두툼한 삼겹살과 다양한 밑반찬이 푸짐한 고기집.",
        rating: 4.7,
        emoji: "🥩"
    },
    {
        id: 12,
        name: "도넛앤라떼",
        category: "카페",
        location: "서울 가로수길",
        description: "수제 도넛과 라떼가 잘 어울리는 감성 카페.",
        rating: 4.5,
        emoji: "🍩"
    }
];

let currentCategory = "all";
let searchQuery = "";

const listEl = document.getElementById("restaurantList");
const searchInput = document.getElementById("searchInput");
const filterBtns = document.querySelectorAll(".filter-btn");

function matchesFilter(restaurant) {
    const matchCategory = currentCategory === "all" || restaurant.category === currentCategory;
    const matchSearch =
        !searchQuery ||
        restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        restaurant.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        restaurant.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
}

function renderCards() {
    const filtered = restaurants.filter(matchesFilter);

    if (filtered.length === 0) {
        listEl.innerHTML = '<p class="no-results">검색 결과가 없어요. 다른 키워드나 카테고리를 시도해 보세요.</p>';
        return;
    }

    listEl.innerHTML = filtered
        .map(
            (r) => `
        <article class="restaurant-card" data-id="${r.id}">
            <div class="card-image">${r.emoji}</div>
            <div class="card-body">
                <span class="card-category">${r.category}</span>
                <h2 class="card-title">${r.name}</h2>
                <p class="card-location">📍 ${r.location}</p>
                <p class="card-desc">${r.description}</p>
                <p class="card-rating">⭐ ${r.rating}</p>
            </div>
        </article>
    `
        )
        .join("");
}

function setActiveFilter(category) {
    currentCategory = category;
    filterBtns.forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.category === category);
    });
    renderCards();
}

filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => setActiveFilter(btn.dataset.category));
});

searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value.trim();
    renderCards();
});

// 초기 렌더
renderCards();
