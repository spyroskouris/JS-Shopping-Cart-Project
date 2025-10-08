let label=document.getElementById("label");
let ShoppingCart=document.getElementById("shopping-cart");
let basket=JSON.parse(localStorage.getItem("data"))||[];
//console.log(basket);
let calculation=()=>{
    let cartIcon=document.getElementById("cartAmount");
    cartIcon.innerHTML=basket.map((x)=>x.item).reduce((x,y)=>x+y,0);
    
};

calculation();

let generateCartItems=()=> {
    if (basket.length !== 0) {
        return ShoppingCart.innerHTML=basket.map((x)=>{
            let {id,item}=x;
            let search=shopItemsData.find((y)=>y.id===id);
            return ` 
            <div class="cartItem">
            <img width="100" src="${search.image}" alt="image"/>
            <div class="details">
            <div class="title-price-x">
            <h4 class="title-price">
            <p class="productName">${search.name}</p>
            <p class="productPrice">$ ${search.price}</p>
            </h4>
            <i onclick="removeItem('${id}')" class="bi bi-x-lg"></i>
            </div>
             <div class="cart-buttons">
              <i onclick="decrement('${id}')" class="bi bi-dash-lg"></i>
                        <div id=${id} class="quantity">${search===undefined?0:item}</div>
                        <i onclick="increment('${id}')" class="bi bi-plus-lg"></i>
                        </div>
            <div class="total-price">            
             <h2>$ ${item*search.price}</h2>
             </div>
            </div>
            </div>
            `;
        })
    } else {
        ShoppingCart.innerHTML = ``;
        label.innerHTML = `
     <h2><span style="color:black">CART IS EMPTY</span></h2>   
    <a href="../main/index.html">
    <button class="HomeBtn">Back to Home</button>
    </a>  `;


    }
};
generateCartItems();

let increment=(id)=>{
    let selectedItem=id;
    console.log(selectedItem);
    let search=basket.find((x)=>x.id===selectedItem);
    if(search===undefined){
        basket.push(
            {
                id:selectedItem,
                item:1
            }
        );

        
    }else{
        search.item+=1;
    }



console.log(basket);
generateCartItems();
update(selectedItem);
localStorage.setItem("data",JSON.stringify(basket));

};

let decrement=(id)=>{
    let selectedItem=id;
    let search=basket.find((x)=>
        x.id===selectedItem
    );
    if(search===undefined) return;
    else if(search.item===0){
        return;
    }else{
        search.item-=1;
    }
    console.log(basket);
      update(selectedItem);
    basket=basket.filter((x)=>x.item!==0);
    generateCartItems();
    localStorage.setItem("data",JSON.stringify(basket));
  
};

let update=(id)=>{
  let search=basket.find((x)=>x.id===id);
 
  document.getElementById(id).innerHTML=search.item;
   console.log(search.item); 
  calculation();
  totalAmount();
};    

let removeItem=(id)=>{
    let selectedItem=id;
    basket=basket.filter((x)=>x.id!==selectedItem);
    generateCartItems();
    localStorage.setItem("data",JSON.stringify(basket));
    
};

let totalAmount=()=>{
    if(basket.length!==0){
    let amount=basket.map((x)=>{
        let {id,item}=x;
           let search=shopItemsData.find((y)=>y.id===id)||[];
           return item*search.price;
    }).reduce((x,y)=>x+y,0);
  label.innerHTML=`
<h2 ><span style="color:black">YOUR TOTAL BILL:$ ${amount}</span></h2>
<button class="checkout">Checkout</button>
<button onclick="removeAll()" class="removeAll">Remove Cart</button>


  `;  
 generateCartItems(); 
    }else return;
};
let removeAll=()=>{
    basket=[];
    generateCartItems();
    localStorage.setItem("data",JSON.stringify(basket));
};


totalAmount();

    