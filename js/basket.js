const basketCars = document.querySelector('.cards')
let basketArr = JSON.parse(localStorage.getItem('basket'))


function renderCars() {
    basketCars.innerHTML = ''
    basketArr.forEach((car, index) => {
        basketCars.innerHTML += `<div class="card">
            <div class="card-icons">
                <div class="credit-barter"> 
                    <a href="#" class="${car.credit ? "credit" : "d-none"}">
                        <i class="fa-solid fa-percent"></i>
                    </a>
                    <a href="#" class="${car.barter ? "barter" : "d-none"}">
                        <i class="fa-solid fa-arrows-rotate"></i>
                    </a>
                </div>

                <button onclick="addWishlist(${car.id})" class="heart-button">
                     <i id="urek-${car.id}" class="fa-solid fa-heart"></i>
                </button >
            </div >
            <img src="${car.images[0]}" alt="${car.brand}" />
            
            <div class="info">
                <div class="price">${car.price} ${car.currency}</div>
                <div class="name">${car.brand} ${car.model} Atego 815</div>
                <div class="details">${car.year}, ${car.engine}L, ${car.odometer} ${car.odometerUnit
            }</div>
            <div class="city">${car.city}</div>
          </div>
          <div  class="basketPageButtons">
          <div>
            <button onclick="actionBasketItemCount(${car.id}, ${-1})" class="minus">-</button>
            <span>${car.basketCount}</span>
            <button onclick="actionBasketItemCount(${car.id}, ${1})" class="plus">+</button>
          </div>
            <button onclick="deleteFromBasket(${car.id})">Delete</button>
          </div>
        </div > `;
    });

}


renderCars()


function actionBasketItemCount(carId, arg) {

    let selectedCar = basketArr.find((item) => item.id == carId)

    selectedCar.basketCount += arg

    if (selectedCar.basketCount <= 0) deleteFromBasket(carId)


    localStorage.setItem('basket', JSON.stringify(basketArr))

    renderCars(basketArr)
}


function deleteFromBasket(carId) {
    basketArr = basketArr.filter(car => car.id != carId)
    renderCars(basketArr)
}