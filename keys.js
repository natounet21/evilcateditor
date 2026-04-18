let keys = []

addEventListener('keydown', (e) => { 
    if (document.activeElement.tagName !== 'INPUT') { 
        keys.push(e.key) 
    }
}); 
addEventListener('keyup', (e) => { 
    keys = keys.filter(k => k !== e.key); 
})

function checkKey(key) {
    return keys.includes(key)
}