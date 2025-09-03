function Sizes(size, price) {
  this.size = size;
  this.price = price;
}

function Crusts(name, price){
  this.name = name;
  this.price = price;
}

function Cheese(name, price){
  this.name = name;
  this.price = price;
}

function Sauce(name, price){
  this.name = name;
  this.price = price;
}

function Toppings(name, price){
  this.name = name;
  this.price = price;
}

var small = new Sizes("small", 600);
var medium = new Sizes("medium", 800);
var large = new Sizes("large", 1200)
var extralarge = new Sizes("extralarge", 1800);

var thin = new Crusts("thin", 250);
var thick = new Crusts("thick", 350);
var stuffed = new Crusts("stuffed", 500)

var mozzarella = new Cheese("mozzarella",200);
var cheddar = new Cheese("cheddar", 350);
var provolone = new Cheese("provolone", 450)

var tomato = new Sauce("tomato",250);
var bbq = new Sauce("bbq", 450);
var alfredo= new Sauce("alfredo", 600)

var meat = new Toppings("meat",500);
var vegetable = new Toppings("vegetable", 350);
var specialtytopping = new Toppings("specialtytopping", 700)


function returnPrice(){
  //size
let size = $("#size").val();
if (size === "Small") {
  sizePrice = small.price;
}
else if(size === "Medium"){
  sizePrice = medium.price;
}

else if(size === "Large") {
  sizePrice = large.price;
}
 else if(size === "Extralarge") {
   sizePrice = extraLarge.price
 }
 else {
   alert("Please select size");
 }
  //Crust
  let crust = $("#crust").val();
  if (crust === "Thin"){
    crustPrice = thin.price;
  }

  else if(crust === "Thick"){
    crustPrice = thick.price;
  }
    else if (crust === "Stuffed"){
        crustPrice= stuffed.price;
      }
    else{
      alert("please select crust");
    }
    // cheese
    let cheese= $("#cheese").val();
    if (cheese==="Mozzarella"){
            cheesePrice = mozzarella.price;
          }
    else if (cheese === "Cheddar"){
            cheesePrice = cheddar.price;
          }
    else if (cheese === "Provolone"){
            cheesePrice= provolone.price;
          }
    else{
      alert("please select cheese");
    }
    // sauce
    let sauce= $("#sauce").val();
    if (sauce==="Tomato"){
                saucePrice = tomato.price;
              }
    else if (sauce === "BBQ"){
                saucePrice = bbq.price;
              }
    else if (sauce === "Alfredo"){
      saucePrice= alfredo.price;
    }
    else{
      alert("please select sauce");
    }
   // topping
    let topping = $("#topping").val();
    if (topping==="Meat"){
        toppingPrice = meat.price;
        }
     else if (topping === "Vegetable") {
        toppingPrice = vegetable.price;
      }
     else if (topping === "specialty toppings"){
        toppingPrice= specialtytoppings.price;
      }
     else {
       alert("please select topping");
     }

      var total = sizePrice + crustPrice + saucePrice + cheesePrice + toppingPrice;
     document.getElementById('price').innerHTML = total;
   }

   $(document).ready(function(){
     $("#order").click(function(){
       returnPrice();
     });
   });
