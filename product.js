const products = {

    1: {
        title: "Jacket Alpha",
        price: "€129",
        image: "images/product1.jpg",
        description: "Protection from wind and rain."
    },

    2: {
        title: "Storm Shell",
        price: "€149",
        image: "images/product2.jpg",
        description: "Technical outdoor layer."
    },

    3: {
        title: "Mountain Fleece",
        price: "€89",
        image: "images/product3.jpg",
        description: "Warmth and comfort."
    },

    4: {
        title: "Trek Backpack",
        price: "€79",
        image: "images/product4.jpg",
        description: "Ready for adventure."
    },

    5: {
        title: "Alpine Jacket",
        price: "€139",
        image: "images/product5.jpg",
        description: "Built for high elevations."
    },

    6: {
        title: "Explorer Pack",
        price: "€99",
        image: "images/product6.jpg",
        description: "Carry everything you need."
    },

    7: {
        title: "Windbreaker",
        price: "€119",
        image: "images/product7.jpg",
        description: "Lightweight protection."
    },

    8: {
        title: "Base Layer",
        price: "€49",
        image: "images/product8.jpg",
        description: "Comfort for every season."
    }

};

const params = new URLSearchParams(window.location.search);

const id = params.get("id");

const product = products[id];

document.getElementById("product-title").textContent =
product.title;

document.getElementById("product-price").textContent =
product.price;

document.getElementById("product-image").src =
product.image;

document.getElementById("product-description").textContent =
product.description;