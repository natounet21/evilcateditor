loadTextures(
    [
    "rotate0.svg",
    "smoke0.svg",
    "smoke1.svg",
    "rain.svg",
    "firespark.svg",
    "stem.svg",
    "leaves.svg",
    "hydrant.svg",
    "flower.svg",
    "gear.svg",
    "tutorialkey.svg",
    "fire.svg",
    "blood.svg",
    "key.svg",
    "jetpack.svg",
    "sword.svg",
    "damage.svg",
], 

"assets/textures"

)

function loadTextures(textures, path) {
    textures.forEach(asset => {
        loadImage(`${path}/${asset}`, asset.split('.')[0])
    })
}