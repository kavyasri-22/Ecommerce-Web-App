let count = 0;

function addToCart(){
    count++;
    document.getElementById("count").innerHTML = "Cart Items: " + count;
}