const camera = {
    x: 0,
    y: 0,
    z: 2,
    initialZoom: 1.5,
    xv: 0,
    yv: 0,
    oldZoom: undefined,
}
const size = {
    screenScale: 70,
    defaultHeight: 640,
    screenWidth: undefined,
    screenHeight: undefined,
    oldWidth: undefined,
    oldHeight: undefined,
    defaultHeightNumber: undefined,
}

display.canvas.width = Math.floor(window.innerWidth)
display.canvas.height = Math.floor(window.innerHeight)
size.screenWidth = display.canvas.width
size.screenHeight = display.canvas.height

function preDrawObject(x, y, w, h) {
    display.context.beginPath()
    display.context.rect(
        screenToWorldX(x), //(x - w / 2) for center
        screenToWorldY(y), //(y - h / 2)
        w * camera.z, h * camera.z)
}

function drawObject(x, y, w, h, color) {
    display.context.fillStyle = color
    preDrawObject(x, y, w, h)
    display.context.fill()
}

const clearScreen = () => {
    display.context.clearRect(0, 0, display.canvas.width, display.canvas.height)
}

function drawObjectWF(x, y, w, h, color) {
    display.context.lineWidth = 1*camera.z
    display.context.strokeStyle = color
    preDrawObject(x, y, w, h)
    display.context.stroke()
}

function loadImage(source, name) {
    try {
        const texture = document.createElement('img')
        texture.src = source
        textures[name] = texture
    } catch (error) {
        throw "networkError: failed to load image: "+ error
    }

}

function drawText(x, y, text, color, size, camera, font) {
    size = size ?? 48
    font = font ?? "Archivo"
    if(camera) {
        x = screenToWorldX(x)
        y = screenToWorldY(y)
    }
    display.context.fillStyle = color
    display.context.font = `${size}px ${font}`
    display.context.fillText(text, x, y)
}

function drawImage(x, y, w, h, source, mirror, auto) {
    //inverse rendering code by jwklong
    if(!textures[source] || !textures[source].complete) { console.log(source); console.log(textures); throw("engineError: tried to draw unloaded image"); return}

    const width = textures[source].width/100
    const height = textures[source].height/100
    //auto = false

    x = screenToWorldX(x)
    y = screenToWorldY(y)

    if(!auto) auto = false
    if(auto) {
        w *= width * camera.z
        h *= height * camera.z
    } else {
        w *= camera.z
        h *= camera.z
    }


    if (mirror) {
    display.context.save()
        display.context.translate(w, 0)
        display.context.scale(-1, 1)
        x *= mirror ? -1 : 1
    }
    display.context.drawImage(textures[source], x, y, w, h)
    if(mirror) {
        display.context.restore()
    }
}

function screenToWorldX(x) {
    return (x + camera.x) * camera.z + size.screenWidth / 2;
}

function screenToWorldY(y) {
    return (y + camera.y) * camera.z + size.screenHeight / 2;
}

function setCamera(x, y, s) {
    const smoothness = 5;
    const damping = 100;
    if (s) {
        x = x - camera.x;
        y = y - camera.y;
        camera.xv += x;
        camera.yv += y;
        camera.x += (x / smoothness);
        camera.y += (y / smoothness);
        camera.xv = camera.xv / damping;
        camera.yv = camera.yv / damping;
    }
    else {
        camera.x = x;
        camera.y = y;
    }
}

let level = []

const player = { 
    x: 0, y: 0, w: 0, h: 0, mirror: false, xv: 0, yv: 0, ox: -40, oy: -20, hbx: 0, hby: 0,
    //1100
    againstWall: false,
    onFloor: false,
    isSneaking: false,
    isRunning: false,
    isFlying: false,
    canFly: false,
    againstCeiling: false,
    dead: false,
    allowFly: true,
    canDie: true,
    attackTime: 0,
    animation: 'idle',
    texture: 'idle0',
    floorTime: 0,
    airTime: 0,
    flyingTime: 0,
    sneakingTime: 0,
    runningTime: 0,
    death: { x: 0, y: 0 },
}

player.allowFly = false



spawn.bush(-200, 70, 2)

spawn.tree(150, 0, 1)

spawn.bush(100, 70, 4)

spawn.flowers(0, 80, 3)

spawn.flowers(220, 80, 9)

spawn.gears(0, -100)

define.gear(0, -100, 100)



//spawn.bush(500, -30, 1)
//spawn.bush(450, 0, 1)
//spawn.bush(400, 30, 1)

define.object(1000, -300, 900, 800, "#373737", 1)

//too tired to explain all this man just go dfind it out urself
define.object(1000, -600, 500, 1000, "#373737", 1)




//ground
define.object(-500, 100, 1200, 200, '#61471b', 0)
define.object(-500, 100, 1200, 10, '#267126', 0)

define.object(-600, -400, 300, 1000, '#61471b', 0)

//first jumps
define.object(600, 50, 1000, 300, "#5b5b5b")

define.object(1000, -600, 300, 500, "#5b5b5b")

//annoying ass crawl
//define.object(1200, -550, 300, 500, "#5b5b5b")


define.object(800, 0, 800, 500, "#5b5b5b") //part before you have to fly up to the thing

define.object(1850, -200, 1000, 700, "#5b5b5b") //ledge you have to fly up to






spawn.hydrant(0, 54)

define.text(-200, -50, 30, 'evil cat game', 'Archivo Black', '#ffffff')
define.text(-130, -25, 20, 'by Axolay', 'Archivo', '#e7e7e7')

define.text(-8, 135, 15, 'move', "Archivo Black", "#ffffff")
spawn.keyboard(-15, 150, "a")
spawn.keyboard(15, 150, "d")

define.text(500, 135, 15, 'jump', "Archivo Black", "#ffffff")
spawn.keyboard(510, 150, "w")

define.text(1075, 30, 15, 'sneak', "Archivo Black", "#ffffff")
spawn.keyboard(1050, 40, "s")
define.text(1080, 55, 15, "+", "Archivo", "#ffffff")
spawn.keyboard(1095, 40, "a")
spawn.keyboard(1125, 40, "d")

define.text(1700, -100, 15, 'fly', "Archivo Black", "#ffffff")
spawn.keyboard(1660, -80, "w")

define.text(1690, -65, 15, "+", "Archivo", "#ffffff")
spawn.keyboard(1705, -80, "a")
spawn.keyboard(1735, -80, "d")

define.text(1690, -35, 15, '(hold)', "Archivo", "#ffffff")


//define.trigger(0, 0, 100, 100, "alert('sex')", "pulse", "9999")

define.trigger(1300, -100, 100, 100, `
    player.allowFly = true;
    loadJetCatTextures();
    removeListItem(level, 62);
    pickupSound();
    `, "pulse", 2)
//define.trigger(386, 2, 100, 100, `killPlayer()`, "pulse", 2)

define.image(1300, -64, 150, 150, 90, "jetpack", 1)

spawn.hydrant(0, 54)
let error = ""
game.tick = async() => {
    try {
    clearScreen()
    renderObjects()
    render_editor();
    if (checkKey("w")) {
        camera.y += 10
    }
    if (checkKey("a")) {
        camera.x += 10
    }
    if (checkKey("d")) {
        camera.x -= 10
    }
    if (checkKey("s")) {
        camera.y -= 10
    }
    do_editor_keys()
    if (checkKey("ArrowUp")) {
        if (height!==10) {
        height -= 10;
        }
    }
    if (checkKey("ArrowDown")) {
        height += 10;
    }
    if (checkKey("ArrowLeft")) {
        if (width!==10) {
        width -= 10;
        }
    }
    if (checkKey("ArrowRight")) {
        width += 10;
    }
    } catch (err)  {
        error = err
    }
    drawText(10,60,error,"#ff0000",30,undefined,"Archivo Black")
    requestAnimationFrame(game.tick)
}
setTimeout(()=>{
requestAnimationFrame(game.tick)
},1000)