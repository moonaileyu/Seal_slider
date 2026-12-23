const beachImages = [
    {
        src: "https://images.unsplash.com/photo-1750363947364-3dc03155cb4a?auto=format&fit=crop&w=1600&q=85"
    },
    {
        src: "https://images.unsplash.com/photo-1748056669483-f20ca87f3721?auto=format&fit=crop&w=1600&q=85"
    },
    {
        src: "https://images.unsplash.com/photo-1769041689435-61cdbdecc53d?auto=format&fit=crop&w=1600&q=85"
    },
    {
        src: "https://images.unsplash.com/photo-1764214730386-f53be05224ac?auto=format&fit=crop&w=1600&q=85"
    },
    {
        src: "https://images.unsplash.com/photo-1750524447143-77bfa0b96f6e?auto=format&fit=crop&w=1600&q=85"
    }
];

const waterImages = [
    {
        src: "https://images.pexels.com/photos/18472847/pexels-photo-18472847/free-photo-of-close-up-of-seal-pup.jpeg?auto=compress&dpr=1&h=750&w=1260"
    },
    {
        src: "https://images.unsplash.com/photo-1645988763238-189fa56e0dcc?auto=format&fit=crop&w=1600&q=85"
    },
    {
        src: "https://images.unsplash.com/photo-1767445309169-5d4cbed969d3?auto=format&fit=crop&w=1600&q=85"
    },
    {
        src: "https://images.unsplash.com/photo-1660785917941-8837e5acf951?auto=format&fit=crop&w=1600&q=85"
    },
    {
        src: "https://images.unsplash.com/photo-1770773865177-8086700e1ae9?auto=format&fit=crop&w=1600&q=85"
    }
];

class Slider {
    constructor(slider, images, showDots) {
        this.slider = slider;
        this.images = images;
        this.currentImage = 0;
        this.timer = null;
        this.showDots = showDots;

        this.image = slider.querySelector(".slide img");
        this.dots = slider.querySelector(".dots");

        slider.querySelector(".prev").addEventListener("click", () => this.previousSlide());
        slider.querySelector(".next").addEventListener("click", () => this.nextSlide());
        slider.querySelector(".play").addEventListener("click", () => this.play());
        slider.querySelector(".stop").addEventListener("click", () => this.stop());

        if (this.showDots) {
            this.createDots();
        } else {
            this.dots.hidden = true;
        }

        this.showSlide(0);
    }

    showSlide(index) {
        this.currentImage = index;
        this.image.src = this.images[index].src;
        this.image.alt = this.images[index].alt;

        if (this.showDots) {
            const dots = this.dots.querySelectorAll("button");

            dots.forEach((dot, i) => {
                dot.classList.toggle("active", i === index);
            });
        }
    }

    nextSlide() {
        this.currentImage++;

        if (this.currentImage === this.images.length) {
            this.currentImage = 0;
        }

        this.showSlide(this.currentImage);
    }

    previousSlide() {
        this.currentImage--;

        if (this.currentImage < 0) {
            this.currentImage = this.images.length - 1;
        }

        this.showSlide(this.currentImage);
    }

    createDots() {
        this.images.forEach((image, index) => {
            const dot = document.createElement("button");
            dot.classList.add("dot");
            dot.type = "button";
            dot.setAttribute("aria-label", "Show image " + (index + 1));

            dot.addEventListener("click", () => this.showSlide(index));
            this.dots.appendChild(dot);
        });
    }

    play() {
        if (this.timer === null) {
            this.timer = setInterval(() => this.nextSlide(), 3000);
        }
    }

    stop() {
        clearInterval(this.timer);
        this.timer = null;
    }
}

const sliderSettings = [
    {
        element: document.querySelector("#slider1"),
        images: beachImages,
        showDots: true
    },
    {
        element: document.querySelector("#slider2"),
        images: waterImages,
        showDots: false
    }
];

sliderSettings.forEach((settings) => {
    new Slider(settings.element, settings.images, settings.showDots);
});
