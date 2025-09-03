$(document).ready(function(){

function Sizes(size, price) {
  this.size = size;
  this.price = price;
}
var small = new Sizes("small", 600);
var medium = new Sizes("medium", 800);
var large = new Sizes("large", 1200)
var extralarge = new Sizes("extralarge", 1800);

    let size = $("#size").val();
    if (size === "Small"){
      price = small.price;
    }
    else if (size ==="medium"){
      price = medium.price
    }
     else if(size === "large") {
       price = large.price;
     }
     else if (size === "extra large"){
       sizePrice = extralarge.price;
     }
   document.getElementById("price").innerHTML = sizePrice;


function Crusts(name, price){
  this.name = name;
  this.price = price;
}
var thin = new Crusts("thin", 250);
var thick = new Crusts("thick", 350);
var stuffed = new Crusts("stuffed", 500)

    let crust = $("#crust").val();
    if (crust ==="thin"){
        crustPrice = thin.price;
      }
    else if (crust === "thick"){
        crustPrice = thick.price;
      }
    else if (crust === "stuffed"){
        crustPrice= stuffed.price;
      }
      document.getElementById("price").innerHTML = cheesePrice;


function Cheese(name, price){
  this.name = name;
  this.price = price;
}
var mozzarella = new Cheese("mozzarella",200);
var cheddar = new Cheese("cheddar", 350);
var provolone = new Cheese("provolone", 450)

    let cheese= $("#cheese").val();
    if (cheese==="Mozzarella"){
            cheesePrice = mozzarella.price;
          }
    else if (cheese === "cheddar"){
            cheesePrice = cheddar.price;
          }
    else if (cheese === "provolone"){
            cheesePrice= provolone.price;
          }
          document.getElementById("price").innerHTML = cheesePrice;


function Sauce(name, price){
  this.name = name;
  this.price = price;
}

var tomato = new Sauce("tomato",250);
var bbq = new Sauce("bbq", 450);
var alfredo= new Sauce("alfredo", 600)

    let sauce= $("#sauce").val();
    if (sauce==="tomato"){
                saucePrice = tomato.price;
              }
    else if (sauce === "bbq"){
                saucePrice = bbq.price;
              }
    else if (sauce === "Alfredo"){
                saucePrice= alfredo.price;
              }
    document.getElementById("price").innerHTML = saucePrice;

function Toppings(name, price){
  this.name = name;
  this.price = price;
}

var meat = new Topping("meat",500);
var vegetable = new Topping("vegetable", 350);
var specialtytopping = new Topping("specialtytopping", 700)

    let topping = $("#toppings").val();
    if (topping==="meat"){
        toppingPrice = meat.price;
        }
     else if (topping === "vegetable") {
                    toppingPrice = vegetable.price;
                  }
     else if (topping === "specialty toppings"){
                    toppingPrice= specialtytoppings.price;
                  }
     document.getElementById("price").innerHTML = toppingPrice;

   $("#order").click(function(){
     returnPrice();

     $("#add-prices").click(function(){
       $("#new-price").append("sizePrice"+
       "crustPrice" + "cheesePrice" +
       "saucePrice" + "toppingPrice"
     );
   });
   });
 });
