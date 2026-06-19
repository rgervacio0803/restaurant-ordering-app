import { menuArray } from '/data.js'

const nameInput = document.getElementById('name')
const cardInput = document.getElementById('card-number')  
const ccvInput = document.getElementById('ccv')
const payBtn = document.getElementById('pay-btn')

document.addEventListener('input', function(){
    if(nameInput.value && cardInput.value && ccvInput.value){
        payBtn.disabled = false
    } else {
        payBtn.disabled = true
    }
})


const orderItems = menuArray.map(function(item) {
    const { name, ingredients, id, price, emoji } = item
    return `
        <div class="menu-wrapper">
            <div class="food-img" >${emoji}</div>
            <div>
                <h3 class="food-name">${name}</h3>
                <p class="food-ing">${ingredients}</p>
                <p class="food-price">$${price}</p>
            </div>
            <button data-id="${id}">+</button>
        </div>
    `
}).join('')

document.getElementById('menu-container').innerHTML = orderItems

let orderArr = [] 

function handleAddItem(itemId){
 const clickedItem = menuArray.filter(function(item){
    return item.id === Number(itemId)
 })[0]
  orderArr.push(clickedItem)
  renderOrder()
}

document.addEventListener('click', function(e){
    if(e.target.classList.contains('remove-btn')){
        const clickedId = Number(e.target.dataset.id)
        orderArr = orderArr.filter(function(item){
            return item.id !== clickedId
   })
   renderOrder()
   } else if(e.target.dataset.id){
    handleAddItem(e.target.dataset.id)
   }
     else if(e.target.id === 'complete-order-btn') {
      document.getElementById('order-modal').style.display = 'flex'
     }
     else if(e.target.classList.contains('modal-btn')){
        const name = document.getElementById('name').value
        document.getElementById('order-modal').style.display = 'none'
        document.getElementById('order-container').innerHTML = 
        `
        <div class="thank-you-state">
        <p class="thank-you-message">Thanks, ${name}! Your order is on its way!</p>
        </div>
        `
     }
})

function renderOrder(){
    const orderedItems = orderArr.map(function(item){
        const { name, price, id } = item
        return `
        <div class="order-item">
        <p class="foodName">${name} 
            <span class="remove-btn" data-id="${id}">remove</span>
        </p>
        <p class="foodPrice">$${price}</p>
    </div>
        `
    }).join('')
    
    const totalPrice = orderArr.reduce((total, item) => total + item.price, 0)
    
    document.getElementById('order-container').innerHTML = `
<div class="yourOrder">
    <h3 class="order-title">Your Order</h3>
    ${orderedItems}
    <div class="total-price">
        <p>Total price:</p>
        <p>$${totalPrice}</p>
    </div>
    <button id="complete-order-btn">Complete order</button>
</div>
`
}

