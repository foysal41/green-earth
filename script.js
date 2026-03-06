const categoryContainer = document.getElementById("categoryContainer");
const treesContainer = document.getElementById("treesContainer");
const loadingSpinner = document.getElementById('loadingSpinner');
const allTreesBtn  = document.getElementById("allTreesBtn");
const treeDetailsModel = document.getElementById("tree_details_model");

// model id getting
const modalImage = document.getElementById('modalImage');
const modalTitle = document.getElementById('modalTitle');
const modalCategory = document.getElementById('modalCategory');
const modelPrice = document.getElementById('modelPrice');
const modalDescription = document.getElementById('modalDescription');

let cart = [];
const cardContainer = document.getElementById('cardContainer')
const totalPrice = document.getElementById('totalPrice');
const emptyCartMessage = document.getElementById('emptyCartMessage');




function showLoading(){
    loadingSpinner.classList.remove('hidden')
    treesContainer.innerHTML = "";

}

function hideLoading(){
  loadingSpinner.classList.add('hidden')
}


async function loadCategory() {
  const res = await fetch(
    "https://openapi.programming-hero.com/api/categories",
  );
  const data = await res.json();

  data.categories.forEach((category) => {
    const categoryBtn = document.createElement("button");
    categoryBtn.classList.add("btn", "btn-outline", "w-full");
    categoryBtn.textContent = category.category_name;
    categoryBtn.onclick = () => selectCategory(category.id, categoryBtn)

    categoryContainer.appendChild(categoryBtn);
  });
}

async function selectCategory(categoryID,  categoryBtn){
     showLoading();

    const allButtons = document.querySelectorAll("#categoryContainer button , #allTreesBtn")
    allButtons.forEach((btn) => {
        btn.classList.remove('btn-primary');
        btn.classList.add('btn-outline')
    });


    categoryBtn.classList.add('btn-primary');
    categoryBtn.classList.remove('btn-outline');



    const res = await fetch(`https://openapi.programming-hero.com/api/category/${categoryID}`)
    const data = await res.json();
    displayTrees(data.plants);

 hideLoading();


    
}


allTreesBtn.addEventListener("click", ()=>{
      const allButtons = document.querySelectorAll("#categoryContainer button , #allTreesBtn")
    allButtons.forEach((btn) => {
        btn.classList.remove('btn-primary');
        btn.classList.add('btn-outline')
    });


    allTreesBtn.classList.add('btn-primary');
    allTreesBtn.classList.remove('btn-outline');

    loadTrees();
})

async function loadTrees() {
showLoading()
  const res = await fetch("https://openapi.programming-hero.com/api/plants");
  const trees = await res.json();
hideLoading();
  displayTrees(trees.plants);
}

function displayTrees(trees) {
  treesContainer.innerHTML = ""; 
  trees.forEach((tree) => {
   
    const card = document.createElement("div");
    card.className = "card bg-base-100  shadow-sm";
    card.innerHTML = `
             <figure>
                <img onclick="openTreeModal(${tree.id})" class="h-48 w-full object-cover" src="${tree.image}" alt="${tree.name}" title="${tree.name}" />
            </figure>
            <div class="card-body">
                <h2 class="card-title tree-title"  >${tree.name}</h2>
                <p class="line-clamp-2">${tree.description}</p>
             <div class="badge badge-outline badge-success">${tree.category}</div>
                        <div class="card-actions justify-between ">
                            <h3 class="font-bold text-xl text-[#4ade80]">$${tree.price}</h3>
                            <button onclick="addToCart(${tree.id}, '${tree.name}' , ${tree.price})"  class="btn btn-primary ">Buy Now</button>
                        </div>
             </div>
        `;

    treesContainer.appendChild(card);


  });
}




async function openTreeModal(tree_Details_ID){
  const res = await fetch(`https://openapi.programming-hero.com/api/plant/${tree_Details_ID}`)
  const data = await res.json();
  const planDetails = data.plants;
  modalTitle.textContent = planDetails.name;
  modalImage.src = planDetails.image;
  modalCategory.innerText =planDetails.category;
  modalDescription.innerText = planDetails.description;
  modelPrice.innerText = planDetails.price;
treeDetailsModel.showModal();
  

}



function addToCart(treeID, treeName, treePrice){
 
 const existingItem = cart.find(item => item.treeID === treeID);
  if(existingItem){
    existingItem.quantity += 1;
  }else{
    cart.push({treeID,treeName, treePrice:Number(treePrice) , quantity:1})
  }

// console.log(cart)
  updateCart();
}
 


function updateCart(){
  cardContainer.innerHTML = "";

  if(cart.length === 0){
    emptyCartMessage.classList.remove('hidden')
    totalPrice.textContent = `$${0}`;
    return;
  }
  emptyCartMessage.classList.add('hidden')

  let total = 0; 
  cart.forEach(item=>{
    total += item.treePrice * item.quantity
    const cartItem = document.createElement('div')
    cartItem.className = "card card-body bg-slate-100";
    cartItem.innerHTML = `
     
                    <div class="flex justify-between items-center">
                        <div>
                            <h2>${item.treeName}</h2>
                            <p>$${item.treePrice} * ${item.quantity}</p>
                        </div>
                    <button class="btn btn-ghost" onclick="removeFromCart(${item.treeID})">X</button>
                    </div>
                    <p class="text-right font-semibold text-xl">$${item.treePrice * item.quantity}</p>          
            
    `

    cardContainer.appendChild(cartItem);
  });

  totalPrice.innerText = `$${total}`;

}


function removeFromCart(treeID){
  const updateCartElement = cart.filter(item => item.treeID !== treeID);
  cart = updateCartElement;
  updateCart();
}


loadTrees();

loadCategory();

