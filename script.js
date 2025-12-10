const carImages = [
    "https://static.wikia.nocookie.net/my-summer-car/images/5/52/Satsuma.png/revision/latest/scale-to-width-down/1000?cb=20180406025715",
    'https://static.wikia.nocookie.net/my-summer-car/images/d/dc/Ferndale.png/revision/latest/scale-to-width-down/1000?cb=20180430160930',
    "https://static.wikia.nocookie.net/my-summer-car/images/d/d5/Hayosiko.png/revision/latest/scale-to-width-down/1000?cb=20171029020011",
    "https://static.wikia.nocookie.net/my-summer-car/images/5/52/Ruscko.png/revision/latest/scale-to-width-down/1000?cb=20181101224655",
];

const gallery = document.getElementById("gallery");

carImages.forEach(url => {
    const img = document.createElement("img");
    img.src = url;
    gallery.appendChild(img);
});
