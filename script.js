
function orderDress(name, price, image) {
    localStorage.setItem("dressName", name);
    localStorage.setItem("dressPrice", price);
    localStorage.setItem("dressImage", image);

    window.location.href = "order.html";
}
