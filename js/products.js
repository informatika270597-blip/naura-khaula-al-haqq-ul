const CL=['S','M','L','XL','XXL'];
const PRODUCTS=[
{
"id": 1,
"group": "tshirt",
"name": "Noera Essential T-Shirt",
"cat": "T-Shirts",
"price": 289000,
"colors": [
{
"name": "Black",
"hex": "#1F1F1F"
}
],
"sizes": [
"S",
"M",
"L",
"XL",
"XXL"
],
"img": "assets/images/tshirt-black.jpg",
"gallery": [
"assets/images/tshirt-black.jpg",
"assets/images/tshirt-black-2.jpg",
"assets/images/tshirt-black-3.jpg"
],
"badge": "Best Seller",
"short": "Kaos oversized minimalis dari katun premium.",
"desc": "Kaos oversized dari katun premium yang lembut, tebal, dan tahan lama. Potongan bersih untuk dipakai setiap hari."
},
{
"id": 2,
"group": "hoodie",
"name": "Noera Essential Hoodie",
"cat": "Hoodies",
"price": 499000,
"colors": [
{
"name": "Beige",
"hex": "#D7C6B3"
}
],
"sizes": [
"S",
"M",
"L",
"XL",
"XXL"
],
"img": "assets/images/hoodie-beige.jpg",
"gallery": [
"assets/images/hoodie-beige.jpg",
"assets/images/hoodie-beige-2.jpg",
"assets/images/hoodie-beige-3.jpg"
],
"badge": "New Arrival",
"short": "Hoodie boxy fit yang hangat dan nyaman.",
"desc": "Hoodie boxy fit dari fleece premium dengan bagian dalam halus. Mudah dipadukan dengan outfit apa pun."
},
{
"id": 3,
"group": "sweatshirt",
"name": "Noera Relaxed Sweatshirt",
"cat": "Sweatshirts",
"price": 429000,
"colors": [
{
"name": "Brown",
"hex": "#8B5B3C"
}
],
"sizes": [
"S",
"M",
"L",
"XL",
"XXL"
],
"img": "assets/images/sweatshirt-brown.jpg",
"gallery": [
"assets/images/sweatshirt-brown.jpg",
"assets/images/sweatshirt-brown-2.jpg",
"assets/images/sweatshirt-brown-3.jpg"
],
"badge": "",
"short": "Sweatshirt relaxed fit yang rapi.",
"desc": "Sweatshirt relaxed fit dengan bahan nyaman dan jatuh yang rapi. Pilihan sempurna untuk gaya kasual timeless."
},
{
"id": 4,
"group": "trousers",
"name": "Noera Relaxed Fit Trousers",
"cat": "Bottoms",
"price": 459000,
"colors": [
{
"name": "Black",
"hex": "#1F1F1F"
}
],
"sizes": [
"S",
"M",
"L",
"XL",
"XXL"
],
"img": "assets/images/trousers-black.jpg",
"gallery": [
"assets/images/trousers-black.jpg",
"assets/images/trousers-black-2.jpg",
"assets/images/trousers-black-3.jpg"
],
"badge": "New Arrival",
"short": "Celana relaxed fit dengan potongan rapi.",
"desc": "Celana panjang relaxed fit dengan lipatan depan dan potongan lurus yang elegan. Nyaman untuk kerja maupun santai."
},
{
"id": 5,
"group": "cap",
"name": "Noera Signature Cap",
"cat": "Accessories",
"price": 199000,
"colors": [
{
"name": "Black",
"hex": "#1F1F1F"
}
],
"sizes": [
"One Size"
],
"img": "assets/images/cap-black.jpg",
"gallery": [
"assets/images/cap-black.jpg",
"assets/images/cap-black-2.jpg",
"assets/images/cap-black-3.jpg"
],
"badge": "",
"short": "Topi dengan bordir tone-on-tone.",
"desc": "Topi baseball dengan bordir signature tone-on-tone dan strap yang dapat disesuaikan."
},
{
"id": 6,
"group": "sneakers",
"name": "Noera Minimal Sneakers",
"cat": "Footwear",
"price": 899000,
"colors": [
{
"name": "Taupe",
"hex": "#B59A82"
}
],
"sizes": [
"40",
"41",
"42",
"43",
"44"
],
"img": "assets/images/sneakers-taupe.jpg",
"gallery": [
"assets/images/sneakers-taupe.jpg",
"assets/images/sneakers-taupe-2.jpg",
"assets/images/sneakers-taupe-3.jpg"
],
"badge": "Best Seller",
"short": "Sneakers minimalis kulit suede taupe.",
"desc": "Sneakers minimalis kombinasi kulit dan suede dengan sol karet gum. Ringan, nyaman, dan mudah dipadukan."
},
{
"id": 7,
"group": "perfume",
"name": "Noera Eau de Parfum",
"cat": "Lifestyle",
"price": 549000,
"colors": [
{
"name": "Black",
"hex": "#1F1F1F"
}
],
"sizes": [
"50 ml"
],
"img": "assets/images/perfume-noera.jpg",
"gallery": [
"assets/images/perfume-noera.jpg",
"assets/images/perfume-noera-2.jpg",
"assets/images/perfume-noera-3.jpg"
],
"badge": "New Arrival",
"short": "Parfum signature dalam botol hitam elegan.",
"desc": "Eau de Parfum beraroma woody dan musk yang lembut dalam botol hitam minimalis. Cocok sebagai signature scent dan hadiah."
},
{
"id": 8,
"group": "tshirt",
"name": "Noera Essential T-Shirt",
"cat": "T-Shirts",
"price": 289000,
"colors": [
{
"name": "Cream",
"hex": "#E8DFD0"
}
],
"sizes": [
"S",
"M",
"L",
"XL",
"XXL"
],
"img": "assets/images/tshirt-cream.jpg",
"gallery": [
"assets/images/tshirt-cream.jpg",
"assets/images/tshirt-cream-2.jpg",
"assets/images/tshirt-cream-3.jpg"
],
"badge": "New Color",
"short": "Kaos oversized minimalis dari katun premium.",
"desc": "Kaos oversized dari katun premium yang lembut, tebal, dan tahan lama. Potongan bersih untuk dipakai setiap hari. Tersedia dalam warna Cream."
},
{
"id": 9,
"group": "tshirt",
"name": "Noera Essential T-Shirt",
"cat": "T-Shirts",
"price": 289000,
"colors": [
{
"name": "Brown",
"hex": "#7A4E33"
}
],
"sizes": [
"S",
"M",
"L",
"XL",
"XXL"
],
"img": "assets/images/tshirt-brown.jpg",
"gallery": [
"assets/images/tshirt-brown.jpg",
"assets/images/tshirt-brown-2.jpg",
"assets/images/tshirt-brown-3.jpg"
],
"badge": "",
"short": "Kaos oversized minimalis dari katun premium.",
"desc": "Kaos oversized dari katun premium yang lembut, tebal, dan tahan lama. Potongan bersih untuk dipakai setiap hari. Tersedia dalam warna Brown."
},
{
"id": 10,
"group": "tshirt",
"name": "Noera Essential T-Shirt",
"cat": "T-Shirts",
"price": 289000,
"colors": [
{
"name": "Grey",
"hex": "#9A9490"
}
],
"sizes": [
"S",
"M",
"L",
"XL",
"XXL"
],
"img": "assets/images/tshirt-grey.jpg",
"gallery": [
"assets/images/tshirt-grey.jpg",
"assets/images/tshirt-grey-2.jpg",
"assets/images/tshirt-grey-3.jpg"
],
"badge": "",
"short": "Kaos oversized minimalis dari katun premium.",
"desc": "Kaos oversized dari katun premium yang lembut, tebal, dan tahan lama. Potongan bersih untuk dipakai setiap hari. Tersedia dalam warna Grey."
},
{
"id": 11,
"group": "hoodie",
"name": "Noera Essential Hoodie",
"cat": "Hoodies",
"price": 499000,
"colors": [
{
"name": "Black",
"hex": "#2A2A2A"
}
],
"sizes": [
"S",
"M",
"L",
"XL",
"XXL"
],
"img": "assets/images/hoodie-black.jpg",
"gallery": [
"assets/images/hoodie-black.jpg",
"assets/images/hoodie-black-2.jpg",
"assets/images/hoodie-black-3.jpg"
],
"badge": "New Color",
"short": "Hoodie boxy fit yang hangat dan nyaman.",
"desc": "Hoodie boxy fit dari fleece premium dengan bagian dalam halus. Mudah dipadukan dengan outfit apa pun. Tersedia dalam warna Black."
},
{
"id": 12,
"group": "hoodie",
"name": "Noera Essential Hoodie",
"cat": "Hoodies",
"price": 499000,
"colors": [
{
"name": "Brown",
"hex": "#7A4E33"
}
],
"sizes": [
"S",
"M",
"L",
"XL",
"XXL"
],
"img": "assets/images/hoodie-brown.jpg",
"gallery": [
"assets/images/hoodie-brown.jpg",
"assets/images/hoodie-brown-2.jpg",
"assets/images/hoodie-brown-3.jpg"
],
"badge": "",
"short": "Hoodie boxy fit yang hangat dan nyaman.",
"desc": "Hoodie boxy fit dari fleece premium dengan bagian dalam halus. Mudah dipadukan dengan outfit apa pun. Tersedia dalam warna Brown."
},
{
"id": 13,
"group": "hoodie",
"name": "Noera Essential Hoodie",
"cat": "Hoodies",
"price": 499000,
"colors": [
{
"name": "Grey",
"hex": "#9A9490"
}
],
"sizes": [
"S",
"M",
"L",
"XL",
"XXL"
],
"img": "assets/images/hoodie-grey.jpg",
"gallery": [
"assets/images/hoodie-grey.jpg",
"assets/images/hoodie-grey-2.jpg",
"assets/images/hoodie-grey-3.jpg"
],
"badge": "",
"short": "Hoodie boxy fit yang hangat dan nyaman.",
"desc": "Hoodie boxy fit dari fleece premium dengan bagian dalam halus. Mudah dipadukan dengan outfit apa pun. Tersedia dalam warna Grey."
},
{
"id": 14,
"group": "sweatshirt",
"name": "Noera Relaxed Sweatshirt",
"cat": "Sweatshirts",
"price": 429000,
"colors": [
{
"name": "Black",
"hex": "#2A2A2A"
}
],
"sizes": [
"S",
"M",
"L",
"XL",
"XXL"
],
"img": "assets/images/sweatshirt-black.jpg",
"gallery": [
"assets/images/sweatshirt-black.jpg",
"assets/images/sweatshirt-black-2.jpg",
"assets/images/sweatshirt-black-3.jpg"
],
"badge": "New Color",
"short": "Sweatshirt relaxed fit yang rapi.",
"desc": "Sweatshirt relaxed fit dengan bahan nyaman dan jatuh yang rapi. Pilihan sempurna untuk gaya kasual timeless. Tersedia dalam warna Black."
},
{
"id": 15,
"group": "sweatshirt",
"name": "Noera Relaxed Sweatshirt",
"cat": "Sweatshirts",
"price": 429000,
"colors": [
{
"name": "Beige",
"hex": "#D7C6B3"
}
],
"sizes": [
"S",
"M",
"L",
"XL",
"XXL"
],
"img": "assets/images/sweatshirt-beige.jpg",
"gallery": [
"assets/images/sweatshirt-beige.jpg",
"assets/images/sweatshirt-beige-2.jpg",
"assets/images/sweatshirt-beige-3.jpg"
],
"badge": "",
"short": "Sweatshirt relaxed fit yang rapi.",
"desc": "Sweatshirt relaxed fit dengan bahan nyaman dan jatuh yang rapi. Pilihan sempurna untuk gaya kasual timeless. Tersedia dalam warna Beige."
},
{
"id": 16,
"group": "sweatshirt",
"name": "Noera Relaxed Sweatshirt",
"cat": "Sweatshirts",
"price": 429000,
"colors": [
{
"name": "Grey",
"hex": "#9A9490"
}
],
"sizes": [
"S",
"M",
"L",
"XL",
"XXL"
],
"img": "assets/images/sweatshirt-grey.jpg",
"gallery": [
"assets/images/sweatshirt-grey.jpg",
"assets/images/sweatshirt-grey-2.jpg",
"assets/images/sweatshirt-grey-3.jpg"
],
"badge": "",
"short": "Sweatshirt relaxed fit yang rapi.",
"desc": "Sweatshirt relaxed fit dengan bahan nyaman dan jatuh yang rapi. Pilihan sempurna untuk gaya kasual timeless. Tersedia dalam warna Grey."
},
{
"id": 17,
"group": "trousers",
"name": "Noera Relaxed Fit Trousers",
"cat": "Bottoms",
"price": 459000,
"colors": [
{
"name": "Beige",
"hex": "#D7C6B3"
}
],
"sizes": [
"S",
"M",
"L",
"XL",
"XXL"
],
"img": "assets/images/trousers-beige.jpg",
"gallery": [
"assets/images/trousers-beige.jpg",
"assets/images/trousers-beige-2.jpg",
"assets/images/trousers-beige-3.jpg"
],
"badge": "New Color",
"short": "Celana relaxed fit dengan potongan rapi.",
"desc": "Celana panjang relaxed fit dengan lipatan depan dan potongan lurus yang elegan. Nyaman untuk kerja maupun santai. Tersedia dalam warna Beige."
},
{
"id": 18,
"group": "trousers",
"name": "Noera Relaxed Fit Trousers",
"cat": "Bottoms",
"price": 459000,
"colors": [
{
"name": "Brown",
"hex": "#7A4E33"
}
],
"sizes": [
"S",
"M",
"L",
"XL",
"XXL"
],
"img": "assets/images/trousers-brown.jpg",
"gallery": [
"assets/images/trousers-brown.jpg",
"assets/images/trousers-brown-2.jpg",
"assets/images/trousers-brown-3.jpg"
],
"badge": "",
"short": "Celana relaxed fit dengan potongan rapi.",
"desc": "Celana panjang relaxed fit dengan lipatan depan dan potongan lurus yang elegan. Nyaman untuk kerja maupun santai. Tersedia dalam warna Brown."
},
{
"id": 19,
"group": "trousers",
"name": "Noera Relaxed Fit Trousers",
"cat": "Bottoms",
"price": 459000,
"colors": [
{
"name": "Grey",
"hex": "#9A9490"
}
],
"sizes": [
"S",
"M",
"L",
"XL",
"XXL"
],
"img": "assets/images/trousers-grey.jpg",
"gallery": [
"assets/images/trousers-grey.jpg",
"assets/images/trousers-grey-2.jpg",
"assets/images/trousers-grey-3.jpg"
],
"badge": "",
"short": "Celana relaxed fit dengan potongan rapi.",
"desc": "Celana panjang relaxed fit dengan lipatan depan dan potongan lurus yang elegan. Nyaman untuk kerja maupun santai. Tersedia dalam warna Grey."
},
{
"id": 20,
"group": "cap",
"name": "Noera Signature Cap",
"cat": "Accessories",
"price": 199000,
"colors": [
{
"name": "Beige",
"hex": "#D7C6B3"
}
],
"sizes": [
"One Size"
],
"img": "assets/images/cap-beige.jpg",
"gallery": [
"assets/images/cap-beige.jpg",
"assets/images/cap-beige-2.jpg",
"assets/images/cap-beige-3.jpg"
],
"badge": "New Color",
"short": "Topi dengan bordir tone-on-tone.",
"desc": "Topi baseball dengan bordir signature tone-on-tone dan strap yang dapat disesuaikan. Tersedia dalam warna Beige."
},
{
"id": 21,
"group": "cap",
"name": "Noera Signature Cap",
"cat": "Accessories",
"price": 199000,
"colors": [
{
"name": "Brown",
"hex": "#7A4E33"
}
],
"sizes": [
"One Size"
],
"img": "assets/images/cap-brown.jpg",
"gallery": [
"assets/images/cap-brown.jpg",
"assets/images/cap-brown-2.jpg",
"assets/images/cap-brown-3.jpg"
],
"badge": "",
"short": "Topi dengan bordir tone-on-tone.",
"desc": "Topi baseball dengan bordir signature tone-on-tone dan strap yang dapat disesuaikan. Tersedia dalam warna Brown."
}
];
