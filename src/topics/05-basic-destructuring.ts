interface AudioPlayer{
    audioVolume: number,
    songDuration: number,
    song: string,
    details: Details
}

interface Details{
    author: string,
    year: number
}

const audioPlayer: AudioPlayer = {
    audioVolume: 90,
    songDuration: 36,
    song: 'Mess',
    details: {
        author: 'Ed Sheran',
        year: 2015
    }
}

//Objetc Destructuring

const song = 'New Song';

const { song: AnotherSong, songDuration: Duration, details } = audioPlayer;

const { author } = details;


console.log(`Song: ${ AnotherSong }`);
console.log(`Duration: ${ Duration }`);
console.log(`Author: ${ author }`);

//Array destructuring
const dbz: string[] = ['Goku', 'Vegeta'];

const [ , , Trunks = 'Not found'] = dbz;

console.log('Personaje 3: ', Trunks);