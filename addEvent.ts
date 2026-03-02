// import shuffledImages from "./build.js"
let prograss = document.getElementById('myPrograss') as HTMLProgressElement
import { build1 } from "./build.js";
import data from "./build.js";
// import { B } from "./build.js";
// import { start } from "./build.js";
let clicked: boolean = false
export default function addClickEvents(cards: HTMLCollection) {
    for (let i = 0; i < cards.length; i++) {
        cards[i]?.addEventListener('click', function () {
            if (cards[i]?.classList.contains('flipped')) { return }
            if (clicked === false) {
                cards[i]?.classList.toggle('flipped')
                if (cards[i]?.classList.contains('flipped')) {
                    HandleFlip(cards[i])
                    data.audio.pause()
                    data.audio.currentTime = 0
                    data.audio.play()
                }
            }
        })
        var increasing: number = 0
        var done: string[] = []
        var visted: number = 23
        function HandleFlip(card: any) {
            let id = card.id
            if (visted === 23) {
                visted = id
            } else {
                if (visted !== id) {
                    clicked = !clicked
                    if (data.backImages[visted] === data.backImages[id]) {
                        done.push(data.backImages[visted]!)
                        done.push(data.backImages[id]!)
                        clicked = !clicked
                        increasing += 10
                        prograss.innerHTML = `${increasing}%`
                        prograss.style = `width: ${increasing}%`
                        prograss.style.transform = `translateX(-50%) scaleX(${increasing / 100})`
                        data.goodAudio.pause()
                        data.goodAudio.currentTime = 0
                        data.goodAudio.play()
                        visted = 23
                    } else {
                        setTimeout(() => {
                            clicked = !clicked
                            data.failAudio.pause()
                            data.failAudio.currentTime = 0
                            data.failAudio.play()
                            cards[visted]?.classList.remove("flipped")
                            cards[id]?.classList.remove("flipped")
                            visted = 23
                        }, 700)
                    }
                }


            }
            if (done.length === data.backImages.length - 2) {   
                console.log(done.length)
                for (let i = 0; i < data.backImages.length; i++) {
                    if (!cards[i]?.classList.contains('flipped')) {
                        cards[i]?.classList.add('flipped')
                        data.audio.pause()
                        data.audio.currentTime = 0
                        data.audio.play()
                        done.push(data.backImages[i]!)
                    }
                }
            }
            if (done.length === data.backImages.length) {
                data.gameOverAudio.pause()
                data.gameOverAudio.currentTime = 0
                data.gameOverAudio.play()
                setTimeout(() => {
                    alert("congratulations you have done")
                    data.backImages=[]
                    build1.start() //here
                    done = []
                    visted = 23
                    increasing = 0;
                    console.log(increasing)
                    prograss.innerHTML = `${increasing}%`
                    prograss.style = `width: ${increasing}%`
                }, 500)
            }
        }
    }
}
