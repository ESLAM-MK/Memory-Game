// import shuffledImages from "./build.js"
let prograss = document.getElementById('myPrograss');
import { build1 } from "./build.js";
import data from "./build.js";
// import { B } from "./build.js";
// import { start } from "./build.js";
let clicked = false;
export default function addClickEvents(cards) {
    var _a;
    for (let i = 0; i < cards.length; i++) {
        (_a = cards[i]) === null || _a === void 0 ? void 0 : _a.addEventListener('click', function () {
            var _a, _b, _c;
            if ((_a = cards[i]) === null || _a === void 0 ? void 0 : _a.classList.contains('flipped')) {
                return;
            }
            if (clicked === false) {
                (_b = cards[i]) === null || _b === void 0 ? void 0 : _b.classList.toggle('flipped');
                if ((_c = cards[i]) === null || _c === void 0 ? void 0 : _c.classList.contains('flipped')) {
                    HandleFlip(cards[i]);
                    data.audio.pause();
                    data.audio.currentTime = 0;
                    data.audio.play();
                }
            }
        });
        var increasing = 0;
        var done = [];
        var visted = 23;
        function HandleFlip(card) {
            var _a, _b;
            let id = card.id;
            if (visted === 23) {
                visted = id;
            }
            else {
                if (visted !== id) {
                    clicked = !clicked;
                    if (data.backImages[visted] === data.backImages[id]) {
                        done.push(data.backImages[visted]);
                        done.push(data.backImages[id]);
                        clicked = !clicked;
                        increasing += 10;
                        prograss.innerHTML = `${increasing}%`;
                        prograss.style = `width: ${increasing}%`;
                        prograss.style.transform = `translateX(-50%) scaleX(${increasing / 100})`;
                        data.goodAudio.pause();
                        data.goodAudio.currentTime = 0;
                        data.goodAudio.play();
                        visted = 23;
                    }
                    else {
                        setTimeout(() => {
                            var _a, _b;
                            clicked = !clicked;
                            data.failAudio.pause();
                            data.failAudio.currentTime = 0;
                            data.failAudio.play();
                            (_a = cards[visted]) === null || _a === void 0 ? void 0 : _a.classList.remove("flipped");
                            (_b = cards[id]) === null || _b === void 0 ? void 0 : _b.classList.remove("flipped");
                            visted = 23;
                        }, 700);
                    }
                }
            }
            if (done.length === data.backImages.length - 2) {
                console.log(done.length);
                for (let i = 0; i < data.backImages.length; i++) {
                    if (!((_a = cards[i]) === null || _a === void 0 ? void 0 : _a.classList.contains('flipped'))) {
                        (_b = cards[i]) === null || _b === void 0 ? void 0 : _b.classList.add('flipped');
                        data.audio.pause();
                        data.audio.currentTime = 0;
                        data.audio.play();
                        done.push(data.backImages[i]);
                    }
                }
            }
            if (done.length === data.backImages.length) {
                data.gameOverAudio.pause();
                data.gameOverAudio.currentTime = 0;
                data.gameOverAudio.play();
                setTimeout(() => {
                    alert("congratulations you have done");
                    data.backImages = [];
                    build1.start(); //here
                    done = [];
                    visted = 23;
                    increasing = 0;
                    console.log(increasing);
                    prograss.innerHTML = `${increasing}%`;
                    prograss.style = `width: ${increasing}%`;
                }, 500);
            }
        }
    }
}
//# sourceMappingURL=addEvent.js.map