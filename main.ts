let mySprite2: Sprite = null
scene.setBackgroundImage(assets.image`skov til projekt`)
let mySprite = sprites.create(assets.image`main character`, SpriteKind.Player)
game.onUpdate(function () {
    mySprite2 = sprites.create(assets.image`main character`, SpriteKind.Player)
    mySprite.setStayInScreen(true)
    mySprite.y = 120
    mySprite.setVelocity(100, 0)
})
game.onUpdate(function () {
    if (mySprite.y < 90) {
        mySprite.y = 90
    }
})
