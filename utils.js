const element = (id) => document.getElementById(id)

const seededRandom = (seed) => {
    const x = Math.sin(seed++) * 10000;
    return x - Math.floor(x);
};

const wait = (ms) => new Promise(r => setTimeout(r, ms))

const freeze = async (frames) => {
    const oldFrame = game.frame
    while(game.frame - oldFrame < frames) { 
        await wait(frameTime) 
    }
}

const random = (min, max) => {
    return Math.random() * (max - min) + min;
}

const randomseed = (min, max,seed) => {
    return seededRandom(seed) * (max - min) + min;
}

const math = (args) => Math

const removeListItem = (array, index) => {
    array.splice(index, 1)
}