import addClickEvents from './addEvent.js'
import { Build } from './classes.js';
const myContainer = document.getElementById("myContainer") as HTMLDivElement;
// const myBtn =document.getElementsByTagName('button')[0]
// console.log(myCards)
const myImages: string[] = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10"];
 export let build1 =new Build(myImages)
//fisher-Yates shuffle
let backImages: string[] = [];
let gameOverAudio = document.createElement('audio') as HTMLAudioElement
gameOverAudio.src = "assets/audio/game-over.mp3"
gameOverAudio.autoplay = false
gameOverAudio.loop = false
let audio = document.createElement('audio') as HTMLAudioElement
audio.src = "assets/audio/flip.mp3"
audio.autoplay = false
audio.loop = false
document.body.appendChild(audio)
let goodAudio = document.createElement('audio') as HTMLAudioElement
goodAudio.src = "assets/audio/good.mp3"
goodAudio.autoplay = false
goodAudio.loop = false
document.body.appendChild(goodAudio)
let failAudio = document.createElement('audio') as HTMLAudioElement
failAudio.src = "assets/audio/fail.mp3"
failAudio.autoplay = false
failAudio.loop = false
document.body.appendChild(failAudio)
let fullAudio = document.createElement('audio') as HTMLAudioElement
fullAudio.src = "assets/audio/fulltrack.mp3"
fullAudio.autoplay = false
fullAudio.loop = true
document.body.appendChild(fullAudio)
// const shuffledImages = randomFun(myImages);

//object
const data = {
  myContainer,
  backImages,
  audio,
  goodAudio,
  failAudio,
  gameOverAudio,
  fullAudio
}
export default data;
document.addEventListener("DOMContentLoaded", () => {
  // start();
  build1.start()
});

