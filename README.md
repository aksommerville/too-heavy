# Too Heavy

Submission for the 2023-4 GDEX Winter Game Jam.

https://aksommerville.itch.io/too-heavy password "hocus-pocus".

https://github.com/aksommerville/too-heavy

## High Scores

| Medals | Time     | Date       | Comment |
|--------|----------|------------|---------|
| DIE    | 4:31.098 | 2023-12-30 | |
| DI-    | 2:17.146 | 2023-12-30 | |
| ---    | 1:51.608 | 2023-12-30 | |
| -IE    | 3:58.454 | 2023-12-30 | |

## Replatform

This was originally written directly for browsers in Javascript, no intermediate API.
That's cool, but I really want to be able to play it on my bespoke consoles too.
That was in fact the main thing that got me started with Egg.
Originally Egg was going to support games written in JS.
And in fact it did, and Too Heavy could build for it! That's in our 'egg' branch, and it's the 'egg-202405' fork of Egg.
That Egg is pretty much unusable. It requires QuickJS, WABT, WAMR, and a custom build of libcurl.

What would it take to build for Egg v1?
 - Input should be no problem. Too Heavy uses a 2-state dpad just like Egg (see src/www/js/core/InputManager.js).
 - Music should be easy, just reinstrument for Egg.
 - Sound effects will be a nuisance. They're hard-coded in src/www/js/core/AudioManager.js. Will need to remake each from scratch in Egg.
 - Rendering... the grappling hook might be some drama, but I think it's all manageable.
 - Beyond src/www/js/core/, there's about 5000 lines of Javascript, which we'd have to rewrite in C.
 - - That's no small thing.

What if we wrote some native platform drivers for Node and ran it like that?
 - No changes, or minimal changes, to the game's JS.
 - Would have to implement some portion of WebAudio and CanvasRenderingContext2D.
 - If we really do it right, it might be usable for other web games. But don't get stuck in that rabbit hole, that's how egg-202405 happened.
 - I've never written a native Node module before. How does that work?
 
Or what about just rewriting the whole thing from scratch, in Egg v1?
 - But I don't wanna.
 - Could take the opportunity to revise core movement. I never liked the teleport or walljump here, and neither did any players.
 - Keep all the data of course. Graphics, music, maps.
 
Punt this until Egg 2 is ready or we give up on it. No sense going through a bunch of work to port to v1 only to have to upgrade then to v2.
If that means we won't have it in time for GDEX 2025, well that sucks but whatever.
