const swatches = document.querySelectorAll('.swatch');
const card = document.getElementById('product-card');
const price = document.getElementById('product-price');

swatches.forEach(swatch => {
  swatch.addEventListener('click', () => {
    const color = swatch.getAttribute('data-color');
    const newPrice = swatch.getAttribute('data-price');

    
    card.classList.remove('red', 'blue', 'green');
    card.classList.add(color);

    
    price.textContent = newPrice;

   
    swatches.forEach(btn => {
      btn.classList.remove('active');
      btn.textContent = '';
    });
    swatch.classList.add('active');
    swatch.textContent = '✓';
  });
});
