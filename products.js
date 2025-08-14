const products = [
  { id: 1, name: 'Smartphone', category: 'electronics', price: 299, rating: 4.5 },
  { id: 2, name: 'Laptop', category: 'electronics', price: 799, rating: 4.7 },
  { id: 3, name: 'Novel Book', category: 'books', price: 19, rating: 4.0 },
  { id: 4, name: 'Headphones', category: 'electronics', price: 99, rating: 4.3 },
  { id: 5, name: 'Science Book', category: 'books', price: 29, rating: 4.8 },
];

const categoryFilter = document.getElementById('categoryFilter');
const sortOrder = document.getElementById('sortOrder');
const productList = document.getElementById('productList');

function renderProducts() {
  let filtered = products;

  // Filter by category
  const category = categoryFilter.value;
  if (category !== 'all') {
    filtered = filtered.filter(p => p.category === category);
  }

  // Sort products
  const sort = sortOrder.value;
  if (sort === 'priceAsc') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sort === 'priceDesc') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sort === 'ratingDesc') {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  productList.innerHTML = filtered.map(p => `
    <div class="product">
      <h3>${p.name}</h3>
      <p>Category: ${p.category}</p>
      <p>Price: $${p.price}</p>
      <p>Rating: ${p.rating}</p>
    </div>
  `).join('');
}

categoryFilter.addEventListener('change', renderProducts);
sortOrder.addEventListener('change', renderProducts);

renderProducts();
