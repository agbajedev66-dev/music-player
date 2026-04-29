let songIndex = 0;
console.log(songIndex)


const songs = [
    {
        title: "Lost In City Lights",
        artist: "Cosmo Sheldrake",
        audio: "./Assets/Audio/lost-in-city-lights-145038.mp3",
        cover: "./Assets/Images/cover-1.jpg",
    },
    {
        title: "Forest Lullaby",
        artist: "Lesim",
        audio: "./Assets/Audio/forest-lullaby-110624.mp3",
        cover: "./Assets/Images/cover-2.jpg",
    },




]
console.log(songs)





// Assigning song to the audio
const audio = new Audio(songs[songIndex].audio);

const playBtn = document.querySelector(".playpause-btn");
const nextBtn = document.querySelector(".next-btn");
const previousBtn = document.querySelector(".previous-btn");
const musicCover = document.querySelector(".music-cover");
const musicTittle = document.querySelector(".song-tittle");
const musicArtist = document.querySelector(".artist");
const progress = document.querySelector(".progress");
console.log(previousBtn)

function loadSong(songIndex) {
    //Setting index of the SOngs Array to song
    const song = songs[songIndex];
    //Assigning the Song index to each property of the Array
    audio.src = song.audio;
    musicCover.src = song.cover;
    musicTittle.textContent = song.title;
    musicArtist.textContent = song.artist;
    audio.onended = (event) => {
        nextSong()
        playpause()
    }


}
loadSong(songIndex)

function musicTime() {
    audio.ontimeupdate = (event) => {
        const songTime = audio.currentTime; //Getting the song current time from the audio with the help of timeUpdate method
        console.log(audio.currentTime)
        const minute = Math.floor(songTime / 60); //Rounding up the songtime to minute and second 
        const second = Math.floor(songTime % 60);
        const formatTime = `${minute} : ${second.toString().padStart(2, '0')}`; // Using tempel literal to assign the converted time to a variable
        document.querySelector(".start-time").textContent = formatTime; // Setting the converted time variable to the HTML Element with textContent

        // Updating progress bar 
        if (audio.duration) {
            progress.value = (audio.currentTime / audio.duration) * 100;
            console.log("Progress Report", progress.value)

            const remainTime = audio.currentTime - audio.duration
            console.log(remainTime)
        } else {
            progress.value = 0;
        }

        // Adding eventListener on  input for adjusting the song play
        progress.addEventListener('input', () => {
            // Adding function to call the new song time
            if (audio.duration) {  // if audio duration is determined then to throw function to avoid errors
                const newTime = (progress.value / 100) * audio.duration;
                audio.currentTime = newTime;
                console.log(newTime)
            }
        })


    }


    audio.onloadedmetadata = (event) => {
        // progress.value = 0
        const songDuration = audio.duration;
        console.log(audio.duration)
        const minute = Math.floor(songDuration / 60);
        const second = Math.floor(songDuration % 60)
        const formatTime = `${minute} : ${second.toString().padStart(2, '0')}`;
        document.querySelector(".end-time").textContent = formatTime;


    }




}
musicTime()

// audio.onprogress = (event) => {
//     console.log(onprogress)

// progress.value = (audio.currentTime / audio.duration) * 100
//     console.log(progress.value)
// }
function playpause() {
    // if paused is true then play
    if (audio.paused) {
        audio.play();

        // Assigning Pause icon when the play button is clicked
        // playBtn.querySelector("img").src = "./Assets/Images/pause.svg"; 
        playBtn.innerHTML = '<img src= "./Assets/Images/pause-time-out.svg">';
    } else {
        audio.pause();
        // playBtn.querySelector("img").src = "./Assets/Images/Play_fill.svg";
        playBtn.innerHTML = '<img src="./Assets/Images/Play_fill.svg" alt="">';
    }

}





function prevSong() {
    console.log("Previous Button Clicked")
    if (songIndex === 0) {
        songIndex = songs.length - 1
        console.log("No Error")
    } else {
        songIndex--;

        console.log("Go Previous Song ")
    }
    loadSong(songIndex)
    audio.play()
    playpause()

}

function nextSong() {
    if (songIndex === songs.length - 1) {
        songIndex = 0
    } else {
        songIndex++;
    }

    loadSong(songIndex)
    audio.play()
    
}



