import butterchicken from "./imgs/butterChicken.jpeg";
import mutton from "./imgs/muttonMasala.jpeg";
import roti from "./imgs/roti.jpeg";
import chicken from "./imgs/chikenMasala.jpeg";
import panner from "./imgs/pannerTikka.jpeg";
import "./index.css";
const menu = document.getElementsByClassName(".menu");
const menuItems = [
  {
    name: "Butter Chicken",
    url: butterchicken,
    info: "Tender tandoori chicken simmered in a velvety tomato gravy, finished with butter and fresh cream.",
    price: 299,
  },
  {
    name: "Mutton Masala",
    url: mutton,
    info: "Juicy mutton slow-cooked with roasted spices, onions and garlic in a rich, fiery masala.",
    price: 449,
  },
  {
    name: "Chicken Masala",
    url: chicken,
    info: "Succulent chicken cooked in a bold onion-tomato gravy with homestyle spices and fresh coriander.",
    price: 299,
  },
  {
    name: "Plain Roti",
    url: roti,
    info: "Soft whole wheat roti, served hot and perfect for soaking up every bit of gravy.",
    price: 19,
  },
  {
    name: "Paneer Tikka",
    url: panner,
    info: "Smoky chargrilled paneer marinated in spiced yogurt, tossed with capsicum and onions.",
    price: 219,
  },
];

const moreBtn = document.querySelector(".more-btn");
moreBtn.addEventListener("click", () => {
  displayDishes();
  moreBtn.hidden = true;
});

function displayDishes() {
  const menu = document.querySelector(".menu-items");

  menuItems.forEach((element) => {
    const div = document.createElement("div");
    div.className = "menu-item";

    const divInfo = document.createElement("div");
    divInfo.className = "item-info";
    div.appendChild(divInfo);

    const img = document.createElement("img");
    img.src = element.url;
    divInfo.appendChild(img);

    const h3 = document.createElement("h3");
    h3.textContent = element.name;
    divInfo.appendChild(h3);

    const p = document.createElement("p");
    p.textContent = element.info;
    divInfo.appendChild(p);

    const span = document.createElement("span");
    span.className = "price";
    span.textContent = "₹" + element.price;
    divInfo.appendChild(span);

    menu.appendChild(div);
  });
}
