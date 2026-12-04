

const articles = JSON.parse(localStorage.getItem('shoppingCard')) || [];
const counts = JSON.parse(localStorage.getItem('productCount')) || 0;
let countP = parseInt(counts);

function updateCount() {
    document.querySelector('#count').textContent = countP !== 0 ? countP : '';
}

updateCount();

//console.log(shoppingCard);
const cardArticles = document.querySelectorAll('.product-card')

cardArticles.forEach( product => {
    //console.log(product)
    
    
    const btnAdd = product.querySelector('.product-button');
    
    
    btnAdd.addEventListener('click', () => {
        
        const productTitle = product.querySelector('.product-title').textContent.trim();
        const productPrice = product.querySelector('.product-price span:last-child').textContent.trim();
        
        const productData = { 
            title: productTitle, 
            price: productPrice, 
            count: 1 
        };
        
        const existingItem = articles.find(item => item.title === productData.title);
       
        if (existingItem) {
            existingItem.count += 1;
        }
        else {
            articles.push(productData);
        }
        

        countP += 1;
        updateCount()
        //console.log(articles);
        localStorage.setItem('shoppingCard', JSON.stringify(articles));
        localStorage.setItem('productCount', JSON.stringify(countP));

    });
})

