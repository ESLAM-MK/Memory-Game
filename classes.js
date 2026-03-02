import data from "./build.js";
import addClickEvents from './addEvent.js';
export class Build {
    constructor(arr) {
        this.myImages = arr;
    }
    randFunction() {
        for (let i = this.myImages.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [this.myImages[i], this.myImages[j]] = [this.myImages[j], this.myImages[i]];
        }
        return this.myImages;
    }
    start() {
        var _a;
        let shuffledImages = this.randFunction();
        data.fullAudio.play();
        console.log(shuffledImages);
        // if (!data.myContainer) return;
        let cardsHTML = "";
        for (let i = 0; i < shuffledImages.length; i++) {
            cardsHTML += `
                <div id="${i}" class=" flip-card col-lg-2 col-sm-4 col-md-3 col-5" >
                <div class="flip-card-inner">
                <div class="flip-card-front">
                <div class="card">
                <img src="assets/back.jpg" class="card-img-top">
                </div>
                </div>
                <div class="flip-card-back">
                <div class="card">
                <img id="backImages" src="assets/images/${shuffledImages[i]}.jpg" class="card-img-top">
                </div>
                </div>
                </div>
                </div>
                `;
        }
        data.myContainer.innerHTML = cardsHTML;
        let cards = document.getElementsByClassName('flip-card');
        for (let i = 0; i < cards.length; i++) {
            const backDiv = (_a = cards[i]) === null || _a === void 0 ? void 0 : _a.querySelector(".flip-card-back");
            const backImg = backDiv.querySelector("img");
            //   console.log(backDiv)
            //   console.log(backImg)
            data.backImages.push(backImg.src);
        }
        console.log(data.backImages.length);
        // console.log(backImages)
        // console.log(cards)
        addClickEvents(cards);
    }
}
//# sourceMappingURL=classes.js.map