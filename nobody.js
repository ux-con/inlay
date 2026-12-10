// Nobody, Chief Nothing Officer, on every Meaningless site. BUILT FILE: don't edit it here.
// Sources: docs/nobody/site/footer.js, docs/nobody/tunnel/nobody-tunnel.js and the kit's atlas;
// rebuild with python3 -I scripts/build-nobody-site.py. Nothing is stored or sent: no cookies, no storage,
// no requests beyond his two pictures, which sit beside this file.
// From the Nobody kit's export (atlas/unified/nobody_atlas.json). Rebuild: scripts/build-nobody-tunnel.py
window.NOBODY_ATLAS = {"atlas":{"columns":18,"file":"nobody_atlas.png","rows":153},"format":"nobody-sprites-v1","frameSize":{"h":36,"w":36},"set":"Unified","states":{"appear_ceiling":{"anchor":{"x":18,"y":20},"description":"Slides down out of the ceiling's hole, overshoots a pixel.","frameCount":8,"frames":[{"durationMs":120,"h":36,"index":0,"w":36,"x":0,"y":3636},{"durationMs":100,"h":36,"index":1,"w":36,"x":36,"y":3636},{"durationMs":100,"h":36,"index":2,"w":36,"x":72,"y":3636},{"durationMs":100,"h":36,"index":3,"w":36,"x":108,"y":3636},{"durationMs":100,"h":36,"index":4,"w":36,"x":144,"y":3636},{"durationMs":100,"h":36,"index":5,"w":36,"x":180,"y":3636},{"durationMs":140,"h":36,"index":6,"w":36,"x":216,"y":3636},{"durationMs":160,"h":36,"index":7,"w":36,"x":252,"y":3636}],"label":"Slide out of the ceiling","mode":"one-shot","next":"upside_down","place":"ceiling","row":101,"settleFrames":[{"durationMs":65,"h":36,"w":36,"x":288,"y":3636},{"durationMs":65,"h":36,"w":36,"x":324,"y":3636}],"state":16},"appear_left":{"anchor":{"x":18,"y":20},"description":"Comes out of the left wall.","frameCount":9,"frames":[{"durationMs":100,"h":36,"index":0,"w":36,"x":0,"y":324},{"durationMs":90,"h":36,"index":1,"w":36,"x":36,"y":324},{"durationMs":90,"h":36,"index":2,"w":36,"x":72,"y":324},{"durationMs":240,"h":36,"index":3,"w":36,"x":108,"y":324},{"durationMs":240,"h":36,"index":4,"w":36,"x":144,"y":324},{"durationMs":200,"h":36,"index":5,"w":36,"x":180,"y":324},{"durationMs":200,"h":36,"index":6,"w":36,"x":216,"y":324},{"durationMs":130,"h":36,"index":7,"w":36,"x":252,"y":324},{"durationMs":130,"h":36,"index":8,"w":36,"x":288,"y":324}],"label":"Appear from the left wall","mode":"one-shot","next":"idle_left","place":"left","row":9,"settleFrames":[{"durationMs":65,"h":36,"w":36,"x":324,"y":324},{"durationMs":65,"h":36,"w":36,"x":360,"y":324}],"state":2},"appear_right":{"anchor":{"x":18,"y":20},"description":"Comes out of the right wall.","frameCount":9,"frames":[{"durationMs":100,"h":36,"index":0,"w":36,"x":0,"y":360},{"durationMs":90,"h":36,"index":1,"w":36,"x":36,"y":360},{"durationMs":90,"h":36,"index":2,"w":36,"x":72,"y":360},{"durationMs":240,"h":36,"index":3,"w":36,"x":108,"y":360},{"durationMs":240,"h":36,"index":4,"w":36,"x":144,"y":360},{"durationMs":200,"h":36,"index":5,"w":36,"x":180,"y":360},{"durationMs":200,"h":36,"index":6,"w":36,"x":216,"y":360},{"durationMs":130,"h":36,"index":7,"w":36,"x":252,"y":360},{"durationMs":130,"h":36,"index":8,"w":36,"x":288,"y":360}],"label":"Appear from the right wall","mode":"one-shot","next":"idle_right","place":"right","row":10,"settleFrames":[{"durationMs":65,"h":36,"w":36,"x":324,"y":360},{"durationMs":65,"h":36,"w":36,"x":360,"y":360}],"state":2},"balloon":{"anchor":{"x":18,"y":20},"description":"A balloon on a string, swaying; he bobs along.","frameCount":8,"frames":[{"durationMs":185,"h":36,"index":0,"w":36,"x":0,"y":5076},{"durationMs":185,"h":36,"index":1,"w":36,"x":36,"y":5076},{"durationMs":185,"h":36,"index":2,"w":36,"x":72,"y":5076},{"durationMs":185,"h":36,"index":3,"w":36,"x":108,"y":5076},{"durationMs":185,"h":36,"index":4,"w":36,"x":144,"y":5076},{"durationMs":185,"h":36,"index":5,"w":36,"x":180,"y":5076},{"durationMs":185,"h":36,"index":6,"w":36,"x":216,"y":5076},{"durationMs":185,"h":36,"index":7,"w":36,"x":252,"y":5076}],"inBetweenEvery":[2,4],"inBetweens":["balloon_look","balloon_tug"],"label":"Playful","mode":"loop","next":"balloon","place":"floor","row":141,"settleFrames":[{"durationMs":65,"h":36,"w":36,"x":288,"y":5076},{"durationMs":65,"h":36,"w":36,"x":324,"y":5076}],"state":20,"still":0},"balloon_ceiling":{"anchor":{"x":18,"y":20},"description":"A balloon on a string, swaying; he bobs along. On the ceiling, the props obey gravity.","frameCount":8,"frames":[{"durationMs":185,"h":36,"index":0,"w":36,"x":0,"y":5112},{"durationMs":185,"h":36,"index":1,"w":36,"x":36,"y":5112},{"durationMs":185,"h":36,"index":2,"w":36,"x":72,"y":5112},{"durationMs":185,"h":36,"index":3,"w":36,"x":108,"y":5112},{"durationMs":185,"h":36,"index":4,"w":36,"x":144,"y":5112},{"durationMs":185,"h":36,"index":5,"w":36,"x":180,"y":5112},{"durationMs":185,"h":36,"index":6,"w":36,"x":216,"y":5112},{"durationMs":185,"h":36,"index":7,"w":36,"x":252,"y":5112}],"inBetweenEvery":[2,4],"inBetweens":["balloon_look_ceiling","balloon_tug_ceiling"],"label":"Playful, on the ceiling","mode":"loop","next":"balloon_ceiling","place":"ceiling","row":142,"settleFrames":[{"durationMs":65,"h":36,"w":36,"x":288,"y":5112},{"durationMs":65,"h":36,"w":36,"x":324,"y":5112}],"state":20,"still":0},"balloon_left":{"anchor":{"x":18,"y":20},"description":"A balloon on a string, swaying; he bobs along. On the left wall, the props obey gravity.","frameCount":8,"frames":[{"durationMs":185,"h":36,"index":0,"w":36,"x":0,"y":5148},{"durationMs":185,"h":36,"index":1,"w":36,"x":36,"y":5148},{"durationMs":185,"h":36,"index":2,"w":36,"x":72,"y":5148},{"durationMs":185,"h":36,"index":3,"w":36,"x":108,"y":5148},{"durationMs":185,"h":36,"index":4,"w":36,"x":144,"y":5148},{"durationMs":185,"h":36,"index":5,"w":36,"x":180,"y":5148},{"durationMs":185,"h":36,"index":6,"w":36,"x":216,"y":5148},{"durationMs":185,"h":36,"index":7,"w":36,"x":252,"y":5148}],"inBetweenEvery":[2,4],"inBetweens":["balloon_look_left","balloon_tug_left"],"label":"Playful, on the left wall","mode":"loop","next":"balloon_left","place":"left","row":143,"settleFrames":[{"durationMs":65,"h":36,"w":36,"x":288,"y":5148},{"durationMs":65,"h":36,"w":36,"x":324,"y":5148}],"state":20,"still":0},"balloon_look":{"anchor":{"x":18,"y":20},"between":"balloon","description":"A look left, then right.","frameCount":8,"frames":[{"durationMs":185,"h":36,"index":0,"w":36,"x":0,"y":5184},{"durationMs":185,"h":36,"index":1,"w":36,"x":36,"y":5184},{"durationMs":185,"h":36,"index":2,"w":36,"x":72,"y":5184},{"durationMs":185,"h":36,"index":3,"w":36,"x":108,"y":5184},{"durationMs":185,"h":36,"index":4,"w":36,"x":144,"y":5184},{"durationMs":185,"h":36,"index":5,"w":36,"x":180,"y":5184},{"durationMs":185,"h":36,"index":6,"w":36,"x":216,"y":5184},{"durationMs":185,"h":36,"index":7,"w":36,"x":252,"y":5184}],"label":"Playful: look around","mode":"one-shot","next":"balloon","place":"floor","row":144,"settleFrames":[],"state":20},"balloon_look_ceiling":{"anchor":{"x":18,"y":20},"between":"balloon_ceiling","description":"A look left, then right. On the ceiling, the props obey gravity.","frameCount":8,"frames":[{"durationMs":185,"h":36,"index":0,"w":36,"x":0,"y":5220},{"durationMs":185,"h":36,"index":1,"w":36,"x":36,"y":5220},{"durationMs":185,"h":36,"index":2,"w":36,"x":72,"y":5220},{"durationMs":185,"h":36,"index":3,"w":36,"x":108,"y":5220},{"durationMs":185,"h":36,"index":4,"w":36,"x":144,"y":5220},{"durationMs":185,"h":36,"index":5,"w":36,"x":180,"y":5220},{"durationMs":185,"h":36,"index":6,"w":36,"x":216,"y":5220},{"durationMs":185,"h":36,"index":7,"w":36,"x":252,"y":5220}],"label":"Playful: look around, on the ceiling","mode":"one-shot","next":"balloon_ceiling","place":"ceiling","row":145,"settleFrames":[],"state":20},"balloon_look_left":{"anchor":{"x":18,"y":20},"between":"balloon_left","description":"A look left, then right. On the left wall, the props obey gravity.","frameCount":8,"frames":[{"durationMs":185,"h":36,"index":0,"w":36,"x":0,"y":5256},{"durationMs":185,"h":36,"index":1,"w":36,"x":36,"y":5256},{"durationMs":185,"h":36,"index":2,"w":36,"x":72,"y":5256},{"durationMs":185,"h":36,"index":3,"w":36,"x":108,"y":5256},{"durationMs":185,"h":36,"index":4,"w":36,"x":144,"y":5256},{"durationMs":185,"h":36,"index":5,"w":36,"x":180,"y":5256},{"durationMs":185,"h":36,"index":6,"w":36,"x":216,"y":5256},{"durationMs":185,"h":36,"index":7,"w":36,"x":252,"y":5256}],"label":"Playful: look around, on the left wall","mode":"one-shot","next":"balloon_left","place":"left","row":146,"settleFrames":[],"state":20},"balloon_look_right":{"anchor":{"x":18,"y":20},"between":"balloon_right","description":"A look left, then right. On the right wall, the props obey gravity.","frameCount":8,"frames":[{"durationMs":185,"h":36,"index":0,"w":36,"x":0,"y":5292},{"durationMs":185,"h":36,"index":1,"w":36,"x":36,"y":5292},{"durationMs":185,"h":36,"index":2,"w":36,"x":72,"y":5292},{"durationMs":185,"h":36,"index":3,"w":36,"x":108,"y":5292},{"durationMs":185,"h":36,"index":4,"w":36,"x":144,"y":5292},{"durationMs":185,"h":36,"index":5,"w":36,"x":180,"y":5292},{"durationMs":185,"h":36,"index":6,"w":36,"x":216,"y":5292},{"durationMs":185,"h":36,"index":7,"w":36,"x":252,"y":5292}],"label":"Playful: look around, on the right wall","mode":"one-shot","next":"balloon_right","place":"right","row":147,"settleFrames":[],"state":20},"balloon_right":{"anchor":{"x":18,"y":20},"description":"A balloon on a string, swaying; he bobs along. On the right wall, the props obey gravity.","frameCount":8,"frames":[{"durationMs":185,"h":36,"index":0,"w":36,"x":0,"y":5328},{"durationMs":185,"h":36,"index":1,"w":36,"x":36,"y":5328},{"durationMs":185,"h":36,"index":2,"w":36,"x":72,"y":5328},{"durationMs":185,"h":36,"index":3,"w":36,"x":108,"y":5328},{"durationMs":185,"h":36,"index":4,"w":36,"x":144,"y":5328},{"durationMs":185,"h":36,"index":5,"w":36,"x":180,"y":5328},{"durationMs":185,"h":36,"index":6,"w":36,"x":216,"y":5328},{"durationMs":185,"h":36,"index":7,"w":36,"x":252,"y":5328}],"inBetweenEvery":[2,4],"inBetweens":["balloon_look_right","balloon_tug_right"],"label":"Playful, on the right wall","mode":"loop","next":"balloon_right","place":"right","row":148,"settleFrames":[{"durationMs":65,"h":36,"w":36,"x":288,"y":5328},{"durationMs":65,"h":36,"w":36,"x":324,"y":5328}],"state":20,"still":0},"balloon_tug":{"anchor":{"x":18,"y":20},"between":"balloon","description":"The balloon tugs him up a pixel.","frameCount":8,"frames":[{"durationMs":185,"h":36,"index":0,"w":36,"x":0,"y":5364},{"durationMs":185,"h":36,"index":1,"w":36,"x":36,"y":5364},{"durationMs":185,"h":36,"index":2,"w":36,"x":72,"y":5364},{"durationMs":185,"h":36,"index":3,"w":36,"x":108,"y":5364},{"durationMs":185,"h":36,"index":4,"w":36,"x":144,"y":5364},{"durationMs":185,"h":36,"index":5,"w":36,"x":180,"y":5364},{"durationMs":185,"h":36,"index":6,"w":36,"x":216,"y":5364},{"durationMs":185,"h":36,"index":7,"w":36,"x":252,"y":5364}],"label":"Playful: tug","mode":"one-shot","next":"balloon","place":"floor","row":149,"settleFrames":[],"state":20},"balloon_tug_ceiling":{"anchor":{"x":18,"y":20},"between":"balloon_ceiling","description":"The balloon tugs him up a pixel. On the ceiling, the props obey gravity.","frameCount":8,"frames":[{"durationMs":185,"h":36,"index":0,"w":36,"x":0,"y":5400},{"durationMs":185,"h":36,"index":1,"w":36,"x":36,"y":5400},{"durationMs":185,"h":36,"index":2,"w":36,"x":72,"y":5400},{"durationMs":185,"h":36,"index":3,"w":36,"x":108,"y":5400},{"durationMs":185,"h":36,"index":4,"w":36,"x":144,"y":5400},{"durationMs":185,"h":36,"index":5,"w":36,"x":180,"y":5400},{"durationMs":185,"h":36,"index":6,"w":36,"x":216,"y":5400},{"durationMs":185,"h":36,"index":7,"w":36,"x":252,"y":5400}],"label":"Playful: tug, on the ceiling","mode":"one-shot","next":"balloon_ceiling","place":"ceiling","row":150,"settleFrames":[],"state":20},"balloon_tug_left":{"anchor":{"x":18,"y":20},"between":"balloon_left","description":"The balloon tugs him up a pixel. On the left wall, the props obey gravity.","frameCount":8,"frames":[{"durationMs":185,"h":36,"index":0,"w":36,"x":0,"y":5436},{"durationMs":185,"h":36,"index":1,"w":36,"x":36,"y":5436},{"durationMs":185,"h":36,"index":2,"w":36,"x":72,"y":5436},{"durationMs":185,"h":36,"index":3,"w":36,"x":108,"y":5436},{"durationMs":185,"h":36,"index":4,"w":36,"x":144,"y":5436},{"durationMs":185,"h":36,"index":5,"w":36,"x":180,"y":5436},{"durationMs":185,"h":36,"index":6,"w":36,"x":216,"y":5436},{"durationMs":185,"h":36,"index":7,"w":36,"x":252,"y":5436}],"label":"Playful: tug, on the left wall","mode":"one-shot","next":"balloon_left","place":"left","row":151,"settleFrames":[],"state":20},"balloon_tug_right":{"anchor":{"x":18,"y":20},"between":"balloon_right","description":"The balloon tugs him up a pixel. On the right wall, the props obey gravity.","frameCount":8,"frames":[{"durationMs":185,"h":36,"index":0,"w":36,"x":0,"y":5472},{"durationMs":185,"h":36,"index":1,"w":36,"x":36,"y":5472},{"durationMs":185,"h":36,"index":2,"w":36,"x":72,"y":5472},{"durationMs":185,"h":36,"index":3,"w":36,"x":108,"y":5472},{"durationMs":185,"h":36,"index":4,"w":36,"x":144,"y":5472},{"durationMs":185,"h":36,"index":5,"w":36,"x":180,"y":5472},{"durationMs":185,"h":36,"index":6,"w":36,"x":216,"y":5472},{"durationMs":185,"h":36,"index":7,"w":36,"x":252,"y":5472}],"label":"Playful: tug, on the right wall","mode":"one-shot","next":"balloon_right","place":"right","row":152,"settleFrames":[],"state":20},"bounce":{"anchor":{"x":18,"y":20},"description":"Jumps clean out of the hole and lands.","frameCount":10,"frames":[{"durationMs":110,"h":36,"index":0,"w":36,"x":0,"y":1620},{"durationMs":90,"h":36,"index":1,"w":36,"x":36,"y":1620},{"durationMs":90,"h":36,"index":2,"w":36,"x":72,"y":1620},{"durationMs":110,"h":36,"index":3,"w":36,"x":108,"y":1620},{"durationMs":160,"h":36,"index":4,"w":36,"x":144,"y":1620},{"durationMs":110,"h":36,"index":5,"w":36,"x":180,"y":1620},{"durationMs":90,"h":36,"index":6,"w":36,"x":216,"y":1620},{"durationMs":90,"h":36,"index":7,"w":36,"x":252,"y":1620},{"durationMs":110,"h":36,"index":8,"w":36,"x":288,"y":1620},{"durationMs":180,"h":36,"index":9,"w":36,"x":324,"y":1620}],"inBetweenEvery":[2,4],"inBetweens":["bounce_blink"],"label":"Excited","mode":"loop","next":"bounce","place":"floor","row":45,"settleFrames":[{"durationMs":65,"h":36,"w":36,"x":360,"y":1620},{"durationMs":65,"h":36,"w":36,"x":396,"y":1620}],"state":8,"still":9},"bounce_blink":{"anchor":{"x":18,"y":20},"between":"bounce","description":"A double blink.","frameCount":6,"frames":[{"durationMs":140,"h":36,"index":0,"w":36,"x":0,"y":1656},{"durationMs":90,"h":36,"index":1,"w":36,"x":36,"y":1656},{"durationMs":140,"h":36,"index":2,"w":36,"x":72,"y":1656},{"durationMs":90,"h":36,"index":3,"w":36,"x":108,"y":1656},{"durationMs":160,"h":36,"index":4,"w":36,"x":144,"y":1656},{"durationMs":140,"h":36,"index":5,"w":36,"x":180,"y":1656}],"label":"Excited: blink twice","mode":"one-shot","next":"bounce","place":"floor","row":46,"settleFrames":[],"state":8},"carry_note":{"anchor":{"x":18,"y":20},"description":"A note lands on his head; he takes it down into Nowhere.","frameCount":10,"frames":[{"durationMs":160,"h":36,"index":0,"w":36,"x":0,"y":1116},{"durationMs":110,"h":36,"index":1,"w":36,"x":36,"y":1116},{"durationMs":110,"h":36,"index":2,"w":36,"x":72,"y":1116},{"durationMs":200,"h":36,"index":3,"w":36,"x":108,"y":1116},{"durationMs":130,"h":36,"index":4,"w":36,"x":144,"y":1116},{"durationMs":110,"h":36,"index":5,"w":36,"x":180,"y":1116},{"durationMs":110,"h":36,"index":6,"w":36,"x":216,"y":1116},{"durationMs":110,"h":36,"index":7,"w":36,"x":252,"y":1116},{"durationMs":120,"h":36,"index":8,"w":36,"x":288,"y":1116},{"durationMs":200,"h":36,"index":9,"w":36,"x":324,"y":1116}],"label":"Carrying a note down","mode":"one-shot","next":"empty_portal","place":"floor","row":31,"settleFrames":[{"durationMs":65,"h":36,"w":36,"x":360,"y":1116},{"durationMs":65,"h":36,"w":36,"x":396,"y":1116}],"state":6},"coffee":{"anchor":{"x":18,"y":20},"description":"A mug beside him, steam rising.","frameCount":8,"frames":[{"durationMs":200,"h":36,"index":0,"w":36,"x":0,"y":4212},{"durationMs":200,"h":36,"index":1,"w":36,"x":36,"y":4212},{"durationMs":200,"h":36,"index":2,"w":36,"x":72,"y":4212},{"durationMs":200,"h":36,"index":3,"w":36,"x":108,"y":4212},{"durationMs":200,"h":36,"index":4,"w":36,"x":144,"y":4212},{"durationMs":200,"h":36,"index":5,"w":36,"x":180,"y":4212},{"durationMs":200,"h":36,"index":6,"w":36,"x":216,"y":4212},{"durationMs":200,"h":36,"index":7,"w":36,"x":252,"y":4212}],"inBetweenEvery":[2,4],"inBetweens":["coffee_blink","coffee_savour"],"label":"Coffee break","mode":"loop","next":"coffee","place":"floor","row":117,"settleFrames":[{"durationMs":65,"h":36,"w":36,"x":288,"y":4212},{"durationMs":65,"h":36,"w":36,"x":324,"y":4212}],"state":18,"still":0},"coffee_blink":{"anchor":{"x":18,"y":20},"between":"coffee","description":"A double blink.","frameCount":6,"frames":[{"durationMs":200,"h":36,"index":0,"w":36,"x":0,"y":4248},{"durationMs":90,"h":36,"index":1,"w":36,"x":36,"y":4248},{"durationMs":200,"h":36,"index":2,"w":36,"x":72,"y":4248},{"durationMs":90,"h":36,"index":3,"w":36,"x":108,"y":4248},{"durationMs":200,"h":36,"index":4,"w":36,"x":144,"y":4248},{"durationMs":200,"h":36,"index":5,"w":36,"x":180,"y":4248}],"label":"Coffee break: blink twice","mode":"one-shot","next":"coffee","place":"floor","row":118,"settleFrames":[],"state":18},"coffee_blink_ceiling":{"anchor":{"x":18,"y":20},"between":"coffee_ceiling","description":"A double blink. On the ceiling, the props obey gravity.","frameCount":6,"frames":[{"durationMs":200,"h":36,"index":0,"w":36,"x":0,"y":4284},{"durationMs":90,"h":36,"index":1,"w":36,"x":36,"y":4284},{"durationMs":200,"h":36,"index":2,"w":36,"x":72,"y":4284},{"durationMs":90,"h":36,"index":3,"w":36,"x":108,"y":4284},{"durationMs":200,"h":36,"index":4,"w":36,"x":144,"y":4284},{"durationMs":200,"h":36,"index":5,"w":36,"x":180,"y":4284}],"label":"Coffee break: blink twice, on the ceiling","mode":"one-shot","next":"coffee_ceiling","place":"ceiling","row":119,"settleFrames":[],"state":18},"coffee_blink_left":{"anchor":{"x":18,"y":20},"between":"coffee_left","description":"A double blink. On the left wall, the props obey gravity.","frameCount":6,"frames":[{"durationMs":200,"h":36,"index":0,"w":36,"x":0,"y":4320},{"durationMs":90,"h":36,"index":1,"w":36,"x":36,"y":4320},{"durationMs":200,"h":36,"index":2,"w":36,"x":72,"y":4320},{"durationMs":90,"h":36,"index":3,"w":36,"x":108,"y":4320},{"durationMs":200,"h":36,"index":4,"w":36,"x":144,"y":4320},{"durationMs":200,"h":36,"index":5,"w":36,"x":180,"y":4320}],"label":"Coffee break: blink twice, on the left wall","mode":"one-shot","next":"coffee_left","place":"left","row":120,"settleFrames":[],"state":18},"coffee_blink_right":{"anchor":{"x":18,"y":20},"between":"coffee_right","description":"A double blink. On the right wall, the props obey gravity.","frameCount":6,"frames":[{"durationMs":200,"h":36,"index":0,"w":36,"x":0,"y":4356},{"durationMs":90,"h":36,"index":1,"w":36,"x":36,"y":4356},{"durationMs":200,"h":36,"index":2,"w":36,"x":72,"y":4356},{"durationMs":90,"h":36,"index":3,"w":36,"x":108,"y":4356},{"durationMs":200,"h":36,"index":4,"w":36,"x":144,"y":4356},{"durationMs":200,"h":36,"index":5,"w":36,"x":180,"y":4356}],"label":"Coffee break: blink twice, on the right wall","mode":"one-shot","next":"coffee_right","place":"right","row":121,"settleFrames":[],"state":18},"coffee_ceiling":{"anchor":{"x":18,"y":20},"description":"A mug beside him, steam rising. On the ceiling, the props obey gravity.","frameCount":8,"frames":[{"durationMs":200,"h":36,"index":0,"w":36,"x":0,"y":4392},{"durationMs":200,"h":36,"index":1,"w":36,"x":36,"y":4392},{"durationMs":200,"h":36,"index":2,"w":36,"x":72,"y":4392},{"durationMs":200,"h":36,"index":3,"w":36,"x":108,"y":4392},{"durationMs":200,"h":36,"index":4,"w":36,"x":144,"y":4392},{"durationMs":200,"h":36,"index":5,"w":36,"x":180,"y":4392},{"durationMs":200,"h":36,"index":6,"w":36,"x":216,"y":4392},{"durationMs":200,"h":36,"index":7,"w":36,"x":252,"y":4392}],"inBetweenEvery":[2,4],"inBetweens":["coffee_blink_ceiling","coffee_savour_ceiling"],"label":"Coffee break, on the ceiling","mode":"loop","next":"coffee_ceiling","place":"ceiling","row":122,"settleFrames":[{"durationMs":65,"h":36,"w":36,"x":288,"y":4392},{"durationMs":65,"h":36,"w":36,"x":324,"y":4392}],"state":18,"still":0},"coffee_left":{"anchor":{"x":18,"y":20},"description":"A mug beside him, steam rising. On the left wall, the props obey gravity.","frameCount":8,"frames":[{"durationMs":200,"h":36,"index":0,"w":36,"x":0,"y":4428},{"durationMs":200,"h":36,"index":1,"w":36,"x":36,"y":4428},{"durationMs":200,"h":36,"index":2,"w":36,"x":72,"y":4428},{"durationMs":200,"h":36,"index":3,"w":36,"x":108,"y":4428},{"durationMs":200,"h":36,"index":4,"w":36,"x":144,"y":4428},{"durationMs":200,"h":36,"index":5,"w":36,"x":180,"y":4428},{"durationMs":200,"h":36,"index":6,"w":36,"x":216,"y":4428},{"durationMs":200,"h":36,"index":7,"w":36,"x":252,"y":4428}],"inBetweenEvery":[2,4],"inBetweens":["coffee_blink_left","coffee_savour_left"],"label":"Coffee break, on the left wall","mode":"loop","next":"coffee_left","place":"left","row":123,"settleFrames":[{"durationMs":65,"h":36,"w":36,"x":288,"y":4428},{"durationMs":65,"h":36,"w":36,"x":324,"y":4428}],"state":18,"still":0},"coffee_right":{"anchor":{"x":18,"y":20},"description":"A mug beside him, steam rising. On the right wall, the props obey gravity.","frameCount":8,"frames":[{"durationMs":200,"h":36,"index":0,"w":36,"x":0,"y":4464},{"durationMs":200,"h":36,"index":1,"w":36,"x":36,"y":4464},{"durationMs":200,"h":36,"index":2,"w":36,"x":72,"y":4464},{"durationMs":200,"h":36,"index":3,"w":36,"x":108,"y":4464},{"durationMs":200,"h":36,"index":4,"w":36,"x":144,"y":4464},{"durationMs":200,"h":36,"index":5,"w":36,"x":180,"y":4464},{"durationMs":200,"h":36,"index":6,"w":36,"x":216,"y":4464},{"durationMs":200,"h":36,"index":7,"w":36,"x":252,"y":4464}],"inBetweenEvery":[2,4],"inBetweens":["coffee_blink_right","coffee_savour_right"],"label":"Coffee break, on the right wall","mode":"loop","next":"coffee_right","place":"right","row":124,"settleFrames":[{"durationMs":65,"h":36,"w":36,"x":288,"y":4464},{"durationMs":65,"h":36,"w":36,"x":324,"y":4464}],"state":18,"still":0},"coffee_savour":{"anchor":{"x":18,"y":20},"between":"coffee","description":"Closes his eyes for a moment.","frameCount":8,"frames":[{"durationMs":200,"h":36,"index":0,"w":36,"x":0,"y":4500},{"durationMs":200,"h":36,"index":1,"w":36,"x":36,"y":4500},{"durationMs":200,"h":36,"index":2,"w":36,"x":72,"y":4500},{"durationMs":200,"h":36,"index":3,"w":36,"x":108,"y":4500},{"durationMs":200,"h":36,"index":4,"w":36,"x":144,"y":4500},{"durationMs":200,"h":36,"index":5,"w":36,"x":180,"y":4500},{"durationMs":200,"h":36,"index":6,"w":36,"x":216,"y":4500},{"durationMs":200,"h":36,"index":7,"w":36,"x":252,"y":4500}],"label":"Coffee break: savour","mode":"one-shot","next":"coffee","place":"floor","row":125,"settleFrames":[],"state":18},"coffee_savour_ceiling":{"anchor":{"x":18,"y":20},"between":"coffee_ceiling","description":"Closes his eyes for a moment. On the ceiling, the props obey gravity.","frameCount":8,"frames":[{"durationMs":200,"h":36,"index":0,"w":36,"x":0,"y":4536},{"durationMs":200,"h":36,"index":1,"w":36,"x":36,"y":4536},{"durationMs":200,"h":36,"index":2,"w":36,"x":72,"y":4536},{"durationMs":200,"h":36,"index":3,"w":36,"x":108,"y":4536},{"durationMs":200,"h":36,"index":4,"w":36,"x":144,"y":4536},{"durationMs":200,"h":36,"index":5,"w":36,"x":180,"y":4536},{"durationMs":200,"h":36,"index":6,"w":36,"x":216,"y":4536},{"durationMs":200,"h":36,"index":7,"w":36,"x":252,"y":4536}],"label":"Coffee break: savour, on the ceiling","mode":"one-shot","next":"coffee_ceiling","place":"ceiling","row":126,"settleFrames":[],"state":18},"coffee_savour_left":{"anchor":{"x":18,"y":20},"between":"coffee_left","description":"Closes his eyes for a moment. On the left wall, the props obey gravity.","frameCount":8,"frames":[{"durationMs":200,"h":36,"index":0,"w":36,"x":0,"y":4572},{"durationMs":200,"h":36,"index":1,"w":36,"x":36,"y":4572},{"durationMs":200,"h":36,"index":2,"w":36,"x":72,"y":4572},{"durationMs":200,"h":36,"index":3,"w":36,"x":108,"y":4572},{"durationMs":200,"h":36,"index":4,"w":36,"x":144,"y":4572},{"durationMs":200,"h":36,"index":5,"w":36,"x":180,"y":4572},{"durationMs":200,"h":36,"index":6,"w":36,"x":216,"y":4572},{"durationMs":200,"h":36,"index":7,"w":36,"x":252,"y":4572}],"label":"Coffee break: savour, on the left wall","mode":"one-shot","next":"coffee_left","place":"left","row":127,"settleFrames":[],"state":18},"coffee_savour_right":{"anchor":{"x":18,"y":20},"between":"coffee_right","description":"Closes his eyes for a moment. On the right wall, the props obey gravity.","frameCount":8,"frames":[{"durationMs":200,"h":36,"index":0,"w":36,"x":0,"y":4608},{"durationMs":200,"h":36,"index":1,"w":36,"x":36,"y":4608},{"durationMs":200,"h":36,"index":2,"w":36,"x":72,"y":4608},{"durationMs":200,"h":36,"index":3,"w":36,"x":108,"y":4608},{"durationMs":200,"h":36,"index":4,"w":36,"x":144,"y":4608},{"durationMs":200,"h":36,"index":5,"w":36,"x":180,"y":4608},{"durationMs":200,"h":36,"index":6,"w":36,"x":216,"y":4608},{"durationMs":200,"h":36,"index":7,"w":36,"x":252,"y":4608}],"label":"Coffee break: savour, on the right wall","mode":"one-shot","next":"coffee_right","place":"right","row":128,"settleFrames":[],"state":18},"confused":{"anchor":{"x":18,"y":20},"description":"Head tilted, a question mark bobbing.","frameCount":6,"frames":[{"durationMs":180,"h":36,"index":0,"w":36,"x":0,"y":828},{"durationMs":180,"h":36,"index":1,"w":36,"x":36,"y":828},{"durationMs":180,"h":36,"index":2,"w":36,"x":72,"y":828},{"durationMs":180,"h":36,"index":3,"w":36,"x":108,"y":828},{"durationMs":180,"h":36,"index":4,"w":36,"x":144,"y":828},{"durationMs":180,"h":36,"index":5,"w":36,"x":180,"y":828}],"inBetweenEvery":[2,4],"inBetweens":["confused_blink"],"label":"Curious","mode":"loop","next":"confused","place":"floor","row":23,"settleFrames":[{"durationMs":65,"h":36,"w":36,"x":216,"y":828},{"durationMs":65,"h":36,"w":36,"x":252,"y":828}],"state":5,"still":0},"confused_blink":{"anchor":{"x":18,"y":20},"between":"confused","description":"A double blink.","frameCount":6,"frames":[{"durationMs":180,"h":36,"index":0,"w":36,"x":0,"y":864},{"durationMs":90,"h":36,"index":1,"w":36,"x":36,"y":864},{"durationMs":180,"h":36,"index":2,"w":36,"x":72,"y":864},{"durationMs":90,"h":36,"index":3,"w":36,"x":108,"y":864},{"durationMs":180,"h":36,"index":4,"w":36,"x":144,"y":864},{"durationMs":180,"h":36,"index":5,"w":36,"x":180,"y":864}],"label":"Curious: blink twice","mode":"one-shot","next":"confused","place":"floor","row":24,"settleFrames":[],"state":5},"confused_blink_ceiling":{"anchor":{"x":18,"y":20},"between":"confused_ceiling","description":"A double blink. On the ceiling, the props obey gravity.","frameCount":6,"frames":[{"durationMs":180,"h":36,"index":0,"w":36,"x":0,"y":900},{"durationMs":90,"h":36,"index":1,"w":36,"x":36,"y":900},{"durationMs":180,"h":36,"index":2,"w":36,"x":72,"y":900},{"durationMs":90,"h":36,"index":3,"w":36,"x":108,"y":900},{"durationMs":180,"h":36,"index":4,"w":36,"x":144,"y":900},{"durationMs":180,"h":36,"index":5,"w":36,"x":180,"y":900}],"label":"Curious: blink twice, on the ceiling","mode":"one-shot","next":"confused_ceiling","place":"ceiling","row":25,"settleFrames":[],"state":5},"confused_blink_left":{"anchor":{"x":18,"y":20},"between":"confused_left","description":"A double blink. On the left wall, the props obey gravity.","frameCount":6,"frames":[{"durationMs":180,"h":36,"index":0,"w":36,"x":0,"y":936},{"durationMs":90,"h":36,"index":1,"w":36,"x":36,"y":936},{"durationMs":180,"h":36,"index":2,"w":36,"x":72,"y":936},{"durationMs":90,"h":36,"index":3,"w":36,"x":108,"y":936},{"durationMs":180,"h":36,"index":4,"w":36,"x":144,"y":936},{"durationMs":180,"h":36,"index":5,"w":36,"x":180,"y":936}],"label":"Curious: blink twice, on the left wall","mode":"one-shot","next":"confused_left","place":"left","row":26,"settleFrames":[],"state":5},"confused_blink_right":{"anchor":{"x":18,"y":20},"between":"confused_right","description":"A double blink. On the right wall, the props obey gravity.","frameCount":6,"frames":[{"durationMs":180,"h":36,"index":0,"w":36,"x":0,"y":972},{"durationMs":90,"h":36,"index":1,"w":36,"x":36,"y":972},{"durationMs":180,"h":36,"index":2,"w":36,"x":72,"y":972},{"durationMs":90,"h":36,"index":3,"w":36,"x":108,"y":972},{"durationMs":180,"h":36,"index":4,"w":36,"x":144,"y":972},{"durationMs":180,"h":36,"index":5,"w":36,"x":180,"y":972}],"label":"Curious: blink twice, on the right wall","mode":"one-shot","next":"confused_right","place":"right","row":27,"settleFrames":[],"state":5},"confused_ceiling":{"anchor":{"x":18,"y":20},"description":"Head tilted, a question mark bobbing. On the ceiling, the props obey gravity.","frameCount":6,"frames":[{"durationMs":180,"h":36,"index":0,"w":36,"x":0,"y":1008},{"durationMs":180,"h":36,"index":1,"w":36,"x":36,"y":1008},{"durationMs":180,"h":36,"index":2,"w":36,"x":72,"y":1008},{"durationMs":180,"h":36,"index":3,"w":36,"x":108,"y":1008},{"durationMs":180,"h":36,"index":4,"w":36,"x":144,"y":1008},{"durationMs":180,"h":36,"index":5,"w":36,"x":180,"y":1008}],"inBetweenEvery":[2,4],"inBetweens":["confused_blink_ceiling"],"label":"Curious, on the ceiling","mode":"loop","next":"confused_ceiling","place":"ceiling","row":28,"settleFrames":[{"durationMs":65,"h":36,"w":36,"x":216,"y":1008},{"durationMs":65,"h":36,"w":36,"x":252,"y":1008}],"state":5,"still":0},"confused_left":{"anchor":{"x":18,"y":20},"description":"Head tilted, a question mark bobbing. On the left wall, the props obey gravity.","frameCount":6,"frames":[{"durationMs":180,"h":36,"index":0,"w":36,"x":0,"y":1044},{"durationMs":180,"h":36,"index":1,"w":36,"x":36,"y":1044},{"durationMs":180,"h":36,"index":2,"w":36,"x":72,"y":1044},{"durationMs":180,"h":36,"index":3,"w":36,"x":108,"y":1044},{"durationMs":180,"h":36,"index":4,"w":36,"x":144,"y":1044},{"durationMs":180,"h":36,"index":5,"w":36,"x":180,"y":1044}],"inBetweenEvery":[2,4],"inBetweens":["confused_blink_left"],"label":"Curious, on the left wall","mode":"loop","next":"confused_left","place":"left","row":29,"settleFrames":[{"durationMs":65,"h":36,"w":36,"x":216,"y":1044},{"durationMs":65,"h":36,"w":36,"x":252,"y":1044}],"state":5,"still":0},"confused_right":{"anchor":{"x":18,"y":20},"description":"Head tilted, a question mark bobbing. On the right wall, the props obey gravity.","frameCount":6,"frames":[{"durationMs":180,"h":36,"index":0,"w":36,"x":0,"y":1080},{"durationMs":180,"h":36,"index":1,"w":36,"x":36,"y":1080},{"durationMs":180,"h":36,"index":2,"w":36,"x":72,"y":1080},{"durationMs":180,"h":36,"index":3,"w":36,"x":108,"y":1080},{"durationMs":180,"h":36,"index":4,"w":36,"x":144,"y":1080},{"durationMs":180,"h":36,"index":5,"w":36,"x":180,"y":1080}],"inBetweenEvery":[2,4],"inBetweens":["confused_blink_right"],"label":"Curious, on the right wall","mode":"loop","next":"confused_right","place":"right","row":30,"settleFrames":[{"durationMs":65,"h":36,"w":36,"x":216,"y":1080},{"durationMs":65,"h":36,"w":36,"x":252,"y":1080}],"state":5,"still":0},"detective":{"anchor":{"x":18,"y":20},"description":"Deerstalker on; his eyes go to the glass, a glint crosses it.","frameCount":6,"frames":[{"durationMs":400,"h":36,"index":0,"w":36,"x":0,"y":3204},{"durationMs":195,"h":36,"index":1,"w":36,"x":36,"y":3204},{"durationMs":195,"h":36,"index":2,"w":36,"x":72,"y":3204},{"durationMs":160,"h":36,"index":3,"w":36,"x":108,"y":3204},{"durationMs":160,"h":36,"index":4,"w":36,"x":144,"y":3204},{"durationMs":300,"h":36,"index":5,"w":36,"x":180,"y":3204}],"inBetweenEvery":[2,4],"inBetweens":["detective_blink"],"label":"Investigating","mode":"loop","next":"detective","place":"floor","row":89,"settleFrames":[{"durationMs":65,"h":36,"w":36,"x":216,"y":3204},{"durationMs":65,"h":36,"w":36,"x":252,"y":3204}],"state":12,"still":3},"detective_blink":{"anchor":{"x":18,"y":20},"between":"detective","description":"A double blink.","frameCount":6,"frames":[{"durationMs":400,"h":36,"index":0,"w":36,"x":0,"y":3240},{"durationMs":90,"h":36,"index":1,"w":36,"x":36,"y":3240},{"durationMs":195,"h":36,"index":2,"w":36,"x":72,"y":3240},{"durationMs":90,"h":36,"index":3,"w":36,"x":108,"y":3240},{"durationMs":160,"h":36,"index":4,"w":36,"x":144,"y":3240},{"durationMs":300,"h":36,"index":5,"w":36,"x":180,"y":3240}],"label":"Investigating: blink twice","mode":"one-shot","next":"detective","place":"floor","row":90,"settleFrames":[],"state":12},"empty_ceiling":{"anchor":{"x":18,"y":20},"description":"The hole on the ceiling.","frameCount":6,"frames":[{"durationMs":150,"h":36,"index":0,"w":36,"x":0,"y":0},{"durationMs":150,"h":36,"index":1,"w":36,"x":36,"y":0},{"durationMs":150,"h":36,"index":2,"w":36,"x":72,"y":0},{"durationMs":150,"h":36,"index":3,"w":36,"x":108,"y":0},{"durationMs":150,"h":36,"index":4,"w":36,"x":144,"y":0},{"durationMs":150,"h":36,"index":5,"w":36,"x":180,"y":0}],"label":"Empty, on the ceiling","mode":"static","next":"empty_ceiling","place":"ceiling","row":0,"settleFrames":[],"state":1,"still":0},"empty_left":{"anchor":{"x":18,"y":20},"description":"The hole on the left wall.","frameCount":6,"frames":[{"durationMs":150,"h":36,"index":0,"w":36,"x":0,"y":36},{"durationMs":150,"h":36,"index":1,"w":36,"x":36,"y":36},{"durationMs":150,"h":36,"index":2,"w":36,"x":72,"y":36},{"durationMs":150,"h":36,"index":3,"w":36,"x":108,"y":36},{"durationMs":150,"h":36,"index":4,"w":36,"x":144,"y":36},{"durationMs":150,"h":36,"index":5,"w":36,"x":180,"y":36}],"label":"Empty, on the left wall","mode":"static","next":"empty_left","place":"left","row":1,"settleFrames":[],"state":1,"still":0},"empty_portal":{"anchor":{"x":18,"y":20},"description":"Nowhere, with nobody in it.","frameCount":6,"frames":[{"durationMs":150,"h":36,"index":0,"w":36,"x":0,"y":72},{"durationMs":150,"h":36,"index":1,"w":36,"x":36,"y":72},{"durationMs":150,"h":36,"index":2,"w":36,"x":72,"y":72},{"durationMs":150,"h":36,"index":3,"w":36,"x":108,"y":72},{"durationMs":150,"h":36,"index":4,"w":36,"x":144,"y":72},{"durationMs":150,"h":36,"index":5,"w":36,"x":180,"y":72}],"label":"Empty portal","mode":"static","next":"empty_portal","place":"floor","row":2,"settleFrames":[],"state":1,"still":0},"empty_right":{"anchor":{"x":18,"y":20},"description":"The hole on the right wall.","frameCount":6,"frames":[{"durationMs":150,"h":36,"index":0,"w":36,"x":0,"y":108},{"durationMs":150,"h":36,"index":1,"w":36,"x":36,"y":108},{"durationMs":150,"h":36,"index":2,"w":36,"x":72,"y":108},{"durationMs":150,"h":36,"index":3,"w":36,"x":108,"y":108},{"durationMs":150,"h":36,"index":4,"w":36,"x":144,"y":108},{"durationMs":150,"h":36,"index":5,"w":36,"x":180,"y":108}],"label":"Empty, on the right wall","mode":"static","next":"empty_right","place":"right","row":3,"settleFrames":[],"state":1,"still":0},"glasses":{"anchor":{"x":18,"y":20},"description":"Codex's glasses; rises a pixel and gets it.","frameCount":6,"frames":[{"durationMs":190,"h":36,"index":0,"w":36,"x":0,"y":2556},{"durationMs":190,"h":36,"index":1,"w":36,"x":36,"y":2556},{"durationMs":190,"h":36,"index":2,"w":36,"x":72,"y":2556},{"durationMs":190,"h":36,"index":3,"w":36,"x":108,"y":2556},{"durationMs":190,"h":36,"index":4,"w":36,"x":144,"y":2556},{"durationMs":190,"h":36,"index":5,"w":36,"x":180,"y":2556}],"inBetweenEvery":[2,4],"inBetweens":["glasses_push"],"label":"Intellectual","mode":"loop","next":"glasses","place":"floor","row":71,"settleFrames":[{"durationMs":65,"h":36,"w":36,"x":216,"y":2556},{"durationMs":65,"h":36,"w":36,"x":252,"y":2556}],"state":11,"still":2},"glasses_push":{"anchor":{"x":18,"y":20},"between":"glasses","description":"Nudges the glasses up a pixel, and they slide back.","frameCount":6,"frames":[{"durationMs":190,"h":36,"index":0,"w":36,"x":0,"y":2592},{"durationMs":190,"h":36,"index":1,"w":36,"x":36,"y":2592},{"durationMs":400,"h":36,"index":2,"w":36,"x":72,"y":2592},{"durationMs":190,"h":36,"index":3,"w":36,"x":108,"y":2592},{"durationMs":190,"h":36,"index":4,"w":36,"x":144,"y":2592},{"durationMs":190,"h":36,"index":5,"w":36,"x":180,"y":2592}],"label":"Intellectual: push the glasses up","mode":"one-shot","next":"glasses","place":"floor","row":72,"settleFrames":[],"state":11},"hello":{"anchor":{"x":18,"y":20},"description":"Eyes shut happy; he sways hello.","frameCount":8,"frames":[{"durationMs":200,"h":36,"index":0,"w":36,"x":0,"y":432},{"durationMs":120,"h":36,"index":1,"w":36,"x":36,"y":432},{"durationMs":140,"h":36,"index":2,"w":36,"x":72,"y":432},{"durationMs":140,"h":36,"index":3,"w":36,"x":108,"y":432},{"durationMs":140,"h":36,"index":4,"w":36,"x":144,"y":432},{"durationMs":140,"h":36,"index":5,"w":36,"x":180,"y":432},{"durationMs":200,"h":36,"index":6,"w":36,"x":216,"y":432},{"durationMs":300,"h":36,"index":7,"w":36,"x":252,"y":432}],"label":"Hello","mode":"one-shot","next":"idle","place":"floor","row":12,"settleFrames":[{"durationMs":65,"h":36,"w":36,"x":288,"y":432},{"durationMs":65,"h":36,"w":36,"x":324,"y":432}],"state":3},"hole_close":{"anchor":{"x":18,"y":20},"description":"The opening, reversed: a pixel's swell, then it shrinks to a dot and is gone.","frameCount":8,"frames":[{"durationMs":160,"h":36,"index":0,"w":36,"x":0,"y":144},{"durationMs":120,"h":36,"index":1,"w":36,"x":36,"y":144},{"durationMs":90,"h":36,"index":2,"w":36,"x":72,"y":144},{"durationMs":70,"h":36,"index":3,"w":36,"x":108,"y":144},{"durationMs":70,"h":36,"index":4,"w":36,"x":144,"y":144},{"durationMs":70,"h":36,"index":5,"w":36,"x":180,"y":144},{"durationMs":80,"h":36,"index":6,"w":36,"x":216,"y":144},{"durationMs":120,"h":36,"index":7,"w":36,"x":252,"y":144}],"label":"The hole closes","mode":"one-shot","next":"no_hole","place":"floor","row":4,"settleFrames":[],"state":1},"hole_open":{"anchor":{"x":18,"y":20},"description":"From nothing, a dot that grows into the hole, opening a pixel too far and settling.","frameCount":8,"frames":[{"durationMs":120,"h":36,"index":0,"w":36,"x":0,"y":180},{"durationMs":80,"h":36,"index":1,"w":36,"x":36,"y":180},{"durationMs":70,"h":36,"index":2,"w":36,"x":72,"y":180},{"durationMs":70,"h":36,"index":3,"w":36,"x":108,"y":180},{"durationMs":70,"h":36,"index":4,"w":36,"x":144,"y":180},{"durationMs":90,"h":36,"index":5,"w":36,"x":180,"y":180},{"durationMs":120,"h":36,"index":6,"w":36,"x":216,"y":180},{"durationMs":160,"h":36,"index":7,"w":36,"x":252,"y":180}],"label":"The hole opens","mode":"one-shot","next":"portal_exit","place":"floor","row":5,"settleFrames":[],"state":1},"horns":{"anchor":{"x":18,"y":20},"description":"Horns; a sly stare, a slow look each way, a quick grin.","frameCount":8,"frames":[{"durationMs":1000,"h":36,"index":0,"w":36,"x":0,"y":3276},{"durationMs":450,"h":36,"index":1,"w":36,"x":36,"y":3276},{"durationMs":350,"h":36,"index":2,"w":36,"x":72,"y":3276},{"durationMs":220,"h":36,"index":3,"w":36,"x":108,"y":3276},{"durationMs":450,"h":36,"index":4,"w":36,"x":144,"y":3276},{"durationMs":300,"h":36,"index":5,"w":36,"x":180,"y":3276},{"durationMs":500,"h":36,"index":6,"w":36,"x":216,"y":3276},{"durationMs":170,"h":36,"index":7,"w":36,"x":252,"y":3276}],"inBetweenEvery":[2,4],"inBetweens":["horns_blink","horns_cackle","horns_scheme","horns_snicker","horns_wink"],"label":"Mischievous","mode":"loop","next":"horns","place":"floor","row":91,"settleFrames":[{"durationMs":65,"h":36,"w":36,"x":288,"y":3276},{"durationMs":65,"h":36,"w":36,"x":324,"y":3276}],"state":13,"still":0},"horns_blink":{"anchor":{"x":18,"y":20},"between":"horns","description":"A double blink.","frameCount":6,"frames":[{"durationMs":1000,"h":36,"index":0,"w":36,"x":0,"y":3312},{"durationMs":90,"h":36,"index":1,"w":36,"x":36,"y":3312},{"durationMs":350,"h":36,"index":2,"w":36,"x":72,"y":3312},{"durationMs":90,"h":36,"index":3,"w":36,"x":108,"y":3312},{"durationMs":450,"h":36,"index":4,"w":36,"x":144,"y":3312},{"durationMs":300,"h":36,"index":5,"w":36,"x":180,"y":3312}],"label":"Mischievous: blink twice","mode":"one-shot","next":"horns","place":"floor","row":92,"settleFrames":[],"state":13},"horns_cackle":{"anchor":{"x":18,"y":20},"between":"horns","description":"A snicker that gets away from him: bigger bounces, then he collects himself.","frameCount":9,"frames":[{"durationMs":200,"h":36,"index":0,"w":36,"x":0,"y":3348},{"durationMs":150,"h":36,"index":1,"w":36,"x":36,"y":3348},{"durationMs":100,"h":36,"index":2,"w":36,"x":72,"y":3348},{"durationMs":110,"h":36,"index":3,"w":36,"x":108,"y":3348},{"durationMs":90,"h":36,"index":4,"w":36,"x":144,"y":3348},{"durationMs":110,"h":36,"index":5,"w":36,"x":180,"y":3348},{"durationMs":100,"h":36,"index":6,"w":36,"x":216,"y":3348},{"durationMs":200,"h":36,"index":7,"w":36,"x":252,"y":3348},{"durationMs":450,"h":36,"index":8,"w":36,"x":288,"y":3348}],"label":"Mischievous: cackle","mode":"one-shot","next":"horns","place":"floor","row":93,"settleFrames":[],"state":13},"horns_scheme":{"anchor":{"x":18,"y":20},"between":"horns","description":"A slow look one way, then the other; a long stare at you; a quick grin.","frameCount":6,"frames":[{"durationMs":300,"h":36,"index":0,"w":36,"x":0,"y":3384},{"durationMs":750,"h":36,"index":1,"w":36,"x":36,"y":3384},{"durationMs":750,"h":36,"index":2,"w":36,"x":72,"y":3384},{"durationMs":1100,"h":36,"index":3,"w":36,"x":108,"y":3384},{"durationMs":160,"h":36,"index":4,"w":36,"x":144,"y":3384},{"durationMs":400,"h":36,"index":5,"w":36,"x":180,"y":3384}],"label":"Mischievous: the scheme","mode":"one-shot","next":"horns","place":"floor","row":94,"settleFrames":[],"state":13},"horns_snicker":{"anchor":{"x":18,"y":20},"between":"horns","description":"His eyes squeeze shut; two little shakes; sly again.","frameCount":7,"frames":[{"durationMs":220,"h":36,"index":0,"w":36,"x":0,"y":3420},{"durationMs":140,"h":36,"index":1,"w":36,"x":36,"y":3420},{"durationMs":90,"h":36,"index":2,"w":36,"x":72,"y":3420},{"durationMs":90,"h":36,"index":3,"w":36,"x":108,"y":3420},{"durationMs":90,"h":36,"index":4,"w":36,"x":144,"y":3420},{"durationMs":180,"h":36,"index":5,"w":36,"x":180,"y":3420},{"durationMs":320,"h":36,"index":6,"w":36,"x":216,"y":3420}],"label":"Mischievous: snicker","mode":"one-shot","next":"horns","place":"floor","row":95,"settleFrames":[],"state":13},"horns_wink":{"anchor":{"x":18,"y":20},"between":"horns","description":"Up a pixel and a wink.","frameCount":6,"frames":[{"durationMs":300,"h":36,"index":0,"w":36,"x":0,"y":3456},{"durationMs":110,"h":36,"index":1,"w":36,"x":36,"y":3456},{"durationMs":380,"h":36,"index":2,"w":36,"x":72,"y":3456},{"durationMs":160,"h":36,"index":3,"w":36,"x":108,"y":3456},{"durationMs":300,"h":36,"index":4,"w":36,"x":144,"y":3456},{"durationMs":300,"h":36,"index":5,"w":36,"x":180,"y":3456}],"label":"Mischievous: wink","mode":"one-shot","next":"horns","place":"floor","row":96,"settleFrames":[],"state":13},"idea":{"anchor":{"x":18,"y":20},"description":"A light bulb over him, his eyes up at it, its rays twinkling.","frameCount":8,"frames":[{"durationMs":260,"h":36,"index":0,"w":36,"x":0,"y":2628},{"durationMs":160,"h":36,"index":1,"w":36,"x":36,"y":2628},{"durationMs":160,"h":36,"index":2,"w":36,"x":72,"y":2628},{"durationMs":160,"h":36,"index":3,"w":36,"x":108,"y":2628},{"durationMs":200,"h":36,"index":4,"w":36,"x":144,"y":2628},{"durationMs":300,"h":36,"index":5,"w":36,"x":180,"y":2628},{"durationMs":120,"h":36,"index":6,"w":36,"x":216,"y":2628},{"durationMs":240,"h":36,"index":7,"w":36,"x":252,"y":2628}],"inBetweenEvery":[2,4],"inBetweens":["idea_blink"],"label":"Bright idea","mode":"loop","next":"idea","place":"floor","row":73,"settleFrames":[{"durationMs":65,"h":36,"w":36,"x":288,"y":2628},{"durationMs":65,"h":36,"w":36,"x":324,"y":2628}],"state":11,"still":3},"idea_blink":{"anchor":{"x":18,"y":20},"between":"idea","description":"A double blink.","frameCount":6,"frames":[{"durationMs":260,"h":36,"index":0,"w":36,"x":0,"y":2664},{"durationMs":90,"h":36,"index":1,"w":36,"x":36,"y":2664},{"durationMs":160,"h":36,"index":2,"w":36,"x":72,"y":2664},{"durationMs":90,"h":36,"index":3,"w":36,"x":108,"y":2664},{"durationMs":200,"h":36,"index":4,"w":36,"x":144,"y":2664},{"durationMs":300,"h":36,"index":5,"w":36,"x":180,"y":2664}],"label":"Bright idea: blink twice","mode":"one-shot","next":"idea","place":"floor","row":74,"settleFrames":[],"state":11},"idea_blink_ceiling":{"anchor":{"x":18,"y":20},"between":"idea_ceiling","description":"A double blink. On the ceiling, the props obey gravity.","frameCount":6,"frames":[{"durationMs":260,"h":36,"index":0,"w":36,"x":0,"y":2700},{"durationMs":90,"h":36,"index":1,"w":36,"x":36,"y":2700},{"durationMs":160,"h":36,"index":2,"w":36,"x":72,"y":2700},{"durationMs":90,"h":36,"index":3,"w":36,"x":108,"y":2700},{"durationMs":200,"h":36,"index":4,"w":36,"x":144,"y":2700},{"durationMs":300,"h":36,"index":5,"w":36,"x":180,"y":2700}],"label":"Bright idea: blink twice, on the ceiling","mode":"one-shot","next":"idea_ceiling","place":"ceiling","row":75,"settleFrames":[],"state":11},"idea_blink_left":{"anchor":{"x":18,"y":20},"between":"idea_left","description":"A double blink. On the left wall, the props obey gravity.","frameCount":6,"frames":[{"durationMs":260,"h":36,"index":0,"w":36,"x":0,"y":2736},{"durationMs":90,"h":36,"index":1,"w":36,"x":36,"y":2736},{"durationMs":160,"h":36,"index":2,"w":36,"x":72,"y":2736},{"durationMs":90,"h":36,"index":3,"w":36,"x":108,"y":2736},{"durationMs":200,"h":36,"index":4,"w":36,"x":144,"y":2736},{"durationMs":300,"h":36,"index":5,"w":36,"x":180,"y":2736}],"label":"Bright idea: blink twice, on the left wall","mode":"one-shot","next":"idea_left","place":"left","row":76,"settleFrames":[],"state":11},"idea_blink_right":{"anchor":{"x":18,"y":20},"between":"idea_right","description":"A double blink. On the right wall, the props obey gravity.","frameCount":6,"frames":[{"durationMs":260,"h":36,"index":0,"w":36,"x":0,"y":2772},{"durationMs":90,"h":36,"index":1,"w":36,"x":36,"y":2772},{"durationMs":160,"h":36,"index":2,"w":36,"x":72,"y":2772},{"durationMs":90,"h":36,"index":3,"w":36,"x":108,"y":2772},{"durationMs":200,"h":36,"index":4,"w":36,"x":144,"y":2772},{"durationMs":300,"h":36,"index":5,"w":36,"x":180,"y":2772}],"label":"Bright idea: blink twice, on the right wall","mode":"one-shot","next":"idea_right","place":"right","row":77,"settleFrames":[],"state":11},"idea_ceiling":{"anchor":{"x":18,"y":20},"description":"A light bulb over him, his eyes up at it, its rays twinkling. On the ceiling, the props obey gravity.","frameCount":8,"frames":[{"durationMs":260,"h":36,"index":0,"w":36,"x":0,"y":2808},{"durationMs":160,"h":36,"index":1,"w":36,"x":36,"y":2808},{"durationMs":160,"h":36,"index":2,"w":36,"x":72,"y":2808},{"durationMs":160,"h":36,"index":3,"w":36,"x":108,"y":2808},{"durationMs":200,"h":36,"index":4,"w":36,"x":144,"y":2808},{"durationMs":300,"h":36,"index":5,"w":36,"x":180,"y":2808},{"durationMs":120,"h":36,"index":6,"w":36,"x":216,"y":2808},{"durationMs":240,"h":36,"index":7,"w":36,"x":252,"y":2808}],"inBetweenEvery":[2,4],"inBetweens":["idea_blink_ceiling"],"label":"Bright idea, on the ceiling","mode":"loop","next":"idea_ceiling","place":"ceiling","row":78,"settleFrames":[{"durationMs":65,"h":36,"w":36,"x":288,"y":2808},{"durationMs":65,"h":36,"w":36,"x":324,"y":2808}],"state":11,"still":3},"idea_left":{"anchor":{"x":18,"y":20},"description":"A light bulb over him, his eyes up at it, its rays twinkling. On the left wall, the props obey gravity.","frameCount":8,"frames":[{"durationMs":260,"h":36,"index":0,"w":36,"x":0,"y":2844},{"durationMs":160,"h":36,"index":1,"w":36,"x":36,"y":2844},{"durationMs":160,"h":36,"index":2,"w":36,"x":72,"y":2844},{"durationMs":160,"h":36,"index":3,"w":36,"x":108,"y":2844},{"durationMs":200,"h":36,"index":4,"w":36,"x":144,"y":2844},{"durationMs":300,"h":36,"index":5,"w":36,"x":180,"y":2844},{"durationMs":120,"h":36,"index":6,"w":36,"x":216,"y":2844},{"durationMs":240,"h":36,"index":7,"w":36,"x":252,"y":2844}],"inBetweenEvery":[2,4],"inBetweens":["idea_blink_left"],"label":"Bright idea, on the left wall","mode":"loop","next":"idea_left","place":"left","row":79,"settleFrames":[{"durationMs":65,"h":36,"w":36,"x":288,"y":2844},{"durationMs":65,"h":36,"w":36,"x":324,"y":2844}],"state":11,"still":3},"idea_right":{"anchor":{"x":18,"y":20},"description":"A light bulb over him, his eyes up at it, its rays twinkling. On the right wall, the props obey gravity.","frameCount":8,"frames":[{"durationMs":260,"h":36,"index":0,"w":36,"x":0,"y":2880},{"durationMs":160,"h":36,"index":1,"w":36,"x":36,"y":2880},{"durationMs":160,"h":36,"index":2,"w":36,"x":72,"y":2880},{"durationMs":160,"h":36,"index":3,"w":36,"x":108,"y":2880},{"durationMs":200,"h":36,"index":4,"w":36,"x":144,"y":2880},{"durationMs":300,"h":36,"index":5,"w":36,"x":180,"y":2880},{"durationMs":120,"h":36,"index":6,"w":36,"x":216,"y":2880},{"durationMs":240,"h":36,"index":7,"w":36,"x":252,"y":2880}],"inBetweenEvery":[2,4],"inBetweens":["idea_blink_right"],"label":"Bright idea, on the right wall","mode":"loop","next":"idea_right","place":"right","row":80,"settleFrames":[{"durationMs":65,"h":36,"w":36,"x":288,"y":2880},{"durationMs":65,"h":36,"w":36,"x":324,"y":2880}],"state":11,"still":3},"idle":{"anchor":{"x":18,"y":20},"description":"His kit's bob: up a pixel, two, back, a pixel's settle, a blink.","frameCount":9,"frames":[{"durationMs":1400,"h":36,"index":0,"w":36,"x":0,"y":468},{"durationMs":110,"h":36,"index":1,"w":36,"x":36,"y":468},{"durationMs":520,"h":36,"index":2,"w":36,"x":72,"y":468},{"durationMs":110,"h":36,"index":3,"w":36,"x":108,"y":468},{"durationMs":90,"h":36,"index":4,"w":36,"x":144,"y":468},{"durationMs":220,"h":36,"index":5,"w":36,"x":180,"y":468},{"durationMs":1100,"h":36,"index":6,"w":36,"x":216,"y":468},{"durationMs":130,"h":36,"index":7,"w":36,"x":252,"y":468},{"durationMs":700,"h":36,"index":8,"w":36,"x":288,"y":468}],"inBetweenEvery":[2,4],"inBetweens":["idle_double_blink","idle_glance_up","idle_hop","idle_look_left","idle_look_right","idle_sigh"],"label":"Neutral","mode":"loop","next":"idle","place":"floor","row":13,"settleFrames":[{"durationMs":65,"h":36,"w":36,"x":324,"y":468},{"durationMs":65,"h":36,"w":36,"x":360,"y":468}],"state":3,"still":0},"idle_double_blink":{"anchor":{"x":18,"y":20},"between":"idle","description":"Two quick blinks.","frameCount":6,"frames":[{"durationMs":300,"h":36,"index":0,"w":36,"x":0,"y":504},{"durationMs":90,"h":36,"index":1,"w":36,"x":36,"y":504},{"durationMs":140,"h":36,"index":2,"w":36,"x":72,"y":504},{"durationMs":90,"h":36,"index":3,"w":36,"x":108,"y":504},{"durationMs":400,"h":36,"index":4,"w":36,"x":144,"y":504},{"durationMs":200,"h":36,"index":5,"w":36,"x":180,"y":504}],"label":"Neutral: blink twice","mode":"one-shot","next":"idle","place":"floor","row":14,"settleFrames":[],"state":3},"idle_glance_up":{"anchor":{"x":18,"y":20},"between":"idle","description":"Eyes up a pixel, a slow blink, down.","frameCount":6,"frames":[{"durationMs":150,"h":36,"index":0,"w":36,"x":0,"y":540},{"durationMs":600,"h":36,"index":1,"w":36,"x":36,"y":540},{"durationMs":160,"h":36,"index":2,"w":36,"x":72,"y":540},{"durationMs":300,"h":36,"index":3,"w":36,"x":108,"y":540},{"durationMs":200,"h":36,"index":4,"w":36,"x":144,"y":540},{"durationMs":300,"h":36,"index":5,"w":36,"x":180,"y":540}],"label":"Neutral: glance up","mode":"one-shot","next":"idle","place":"floor","row":15,"settleFrames":[],"state":3},"idle_hop":{"anchor":{"x":18,"y":20},"between":"idle","description":"A crouch and a little hop.","frameCount":6,"frames":[{"durationMs":90,"h":36,"index":0,"w":36,"x":0,"y":576},{"durationMs":90,"h":36,"index":1,"w":36,"x":36,"y":576},{"durationMs":120,"h":36,"index":2,"w":36,"x":72,"y":576},{"durationMs":90,"h":36,"index":3,"w":36,"x":108,"y":576},{"durationMs":90,"h":36,"index":4,"w":36,"x":144,"y":576},{"durationMs":200,"h":36,"index":5,"w":36,"x":180,"y":576}],"label":"Neutral: hop","mode":"one-shot","next":"idle","place":"floor","row":16,"settleFrames":[],"state":3},"idle_left":{"anchor":{"x":18,"y":20},"description":"The bob, out of the left wall.","frameCount":9,"frames":[{"durationMs":1400,"h":36,"index":0,"w":36,"x":0,"y":612},{"durationMs":110,"h":36,"index":1,"w":36,"x":36,"y":612},{"durationMs":520,"h":36,"index":2,"w":36,"x":72,"y":612},{"durationMs":110,"h":36,"index":3,"w":36,"x":108,"y":612},{"durationMs":90,"h":36,"index":4,"w":36,"x":144,"y":612},{"durationMs":220,"h":36,"index":5,"w":36,"x":180,"y":612},{"durationMs":1100,"h":36,"index":6,"w":36,"x":216,"y":612},{"durationMs":130,"h":36,"index":7,"w":36,"x":252,"y":612},{"durationMs":700,"h":36,"index":8,"w":36,"x":288,"y":612}],"label":"Neutral, on the left wall","mode":"loop","next":"idle_left","place":"left","row":17,"settleFrames":[{"durationMs":65,"h":36,"w":36,"x":324,"y":612},{"durationMs":65,"h":36,"w":36,"x":360,"y":612}],"state":3,"still":0},"idle_look_left":{"anchor":{"x":18,"y":20},"between":"idle","description":"Looks left, holds, blinks, back.","frameCount":6,"frames":[{"durationMs":150,"h":36,"index":0,"w":36,"x":0,"y":648},{"durationMs":500,"h":36,"index":1,"w":36,"x":36,"y":648},{"durationMs":300,"h":36,"index":2,"w":36,"x":72,"y":648},{"durationMs":110,"h":36,"index":3,"w":36,"x":108,"y":648},{"durationMs":200,"h":36,"index":4,"w":36,"x":144,"y":648},{"durationMs":300,"h":36,"index":5,"w":36,"x":180,"y":648}],"label":"Neutral: look left","mode":"one-shot","next":"idle","place":"floor","row":18,"settleFrames":[],"state":3},"idle_look_right":{"anchor":{"x":18,"y":20},"between":"idle","description":"Looks right, holds, blinks, back.","frameCount":6,"frames":[{"durationMs":150,"h":36,"index":0,"w":36,"x":0,"y":684},{"durationMs":500,"h":36,"index":1,"w":36,"x":36,"y":684},{"durationMs":300,"h":36,"index":2,"w":36,"x":72,"y":684},{"durationMs":110,"h":36,"index":3,"w":36,"x":108,"y":684},{"durationMs":200,"h":36,"index":4,"w":36,"x":144,"y":684},{"durationMs":300,"h":36,"index":5,"w":36,"x":180,"y":684}],"label":"Neutral: look right","mode":"one-shot","next":"idle","place":"floor","row":19,"settleFrames":[],"state":3},"idle_right":{"anchor":{"x":18,"y":20},"description":"The bob, out of the right wall.","frameCount":9,"frames":[{"durationMs":1400,"h":36,"index":0,"w":36,"x":0,"y":720},{"durationMs":110,"h":36,"index":1,"w":36,"x":36,"y":720},{"durationMs":520,"h":36,"index":2,"w":36,"x":72,"y":720},{"durationMs":110,"h":36,"index":3,"w":36,"x":108,"y":720},{"durationMs":90,"h":36,"index":4,"w":36,"x":144,"y":720},{"durationMs":220,"h":36,"index":5,"w":36,"x":180,"y":720},{"durationMs":1100,"h":36,"index":6,"w":36,"x":216,"y":720},{"durationMs":130,"h":36,"index":7,"w":36,"x":252,"y":720},{"durationMs":700,"h":36,"index":8,"w":36,"x":288,"y":720}],"label":"Neutral, on the right wall","mode":"loop","next":"idle_right","place":"right","row":20,"settleFrames":[{"durationMs":65,"h":36,"w":36,"x":324,"y":720},{"durationMs":65,"h":36,"w":36,"x":360,"y":720}],"state":3,"still":0},"idle_sigh":{"anchor":{"x":18,"y":20},"between":"idle","description":"Breathes in (up a pixel), out (down one below rest), settles.","frameCount":6,"frames":[{"durationMs":200,"h":36,"index":0,"w":36,"x":0,"y":756},{"durationMs":300,"h":36,"index":1,"w":36,"x":36,"y":756},{"durationMs":400,"h":36,"index":2,"w":36,"x":72,"y":756},{"durationMs":200,"h":36,"index":3,"w":36,"x":108,"y":756},{"durationMs":500,"h":36,"index":4,"w":36,"x":144,"y":756},{"durationMs":300,"h":36,"index":5,"w":36,"x":180,"y":756}],"label":"Neutral: sigh","mode":"one-shot","next":"idle","place":"floor","row":21,"settleFrames":[],"state":3},"leave_ceiling":{"anchor":{"x":18,"y":20},"description":"A hop, then back into Nowhere through the ceiling.","frameCount":6,"frames":[{"durationMs":130,"h":36,"index":0,"w":36,"x":0,"y":1152},{"durationMs":130,"h":36,"index":1,"w":36,"x":36,"y":1152},{"durationMs":130,"h":36,"index":2,"w":36,"x":72,"y":1152},{"durationMs":130,"h":36,"index":3,"w":36,"x":108,"y":1152},{"durationMs":130,"h":36,"index":4,"w":36,"x":144,"y":1152},{"durationMs":130,"h":36,"index":5,"w":36,"x":180,"y":1152}],"label":"Leave by the ceiling","mode":"one-shot","next":"empty_ceiling","place":"ceiling","row":32,"settleFrames":[{"durationMs":65,"h":36,"w":36,"x":216,"y":1152},{"durationMs":65,"h":36,"w":36,"x":252,"y":1152}],"state":6},"leave_floor":{"anchor":{"x":18,"y":20},"description":"A hop, then back into Nowhere.","frameCount":6,"frames":[{"durationMs":130,"h":36,"index":0,"w":36,"x":0,"y":1188},{"durationMs":130,"h":36,"index":1,"w":36,"x":36,"y":1188},{"durationMs":130,"h":36,"index":2,"w":36,"x":72,"y":1188},{"durationMs":130,"h":36,"index":3,"w":36,"x":108,"y":1188},{"durationMs":130,"h":36,"index":4,"w":36,"x":144,"y":1188},{"durationMs":130,"h":36,"index":5,"w":36,"x":180,"y":1188}],"label":"Leave by the floor","mode":"one-shot","next":"empty_portal","place":"floor","row":33,"settleFrames":[{"durationMs":65,"h":36,"w":36,"x":216,"y":1188},{"durationMs":65,"h":36,"w":36,"x":252,"y":1188}],"state":6},"leave_left":{"anchor":{"x":18,"y":20},"description":"A hop, then back into Nowhere through the left wall.","frameCount":6,"frames":[{"durationMs":130,"h":36,"index":0,"w":36,"x":0,"y":1224},{"durationMs":130,"h":36,"index":1,"w":36,"x":36,"y":1224},{"durationMs":130,"h":36,"index":2,"w":36,"x":72,"y":1224},{"durationMs":130,"h":36,"index":3,"w":36,"x":108,"y":1224},{"durationMs":130,"h":36,"index":4,"w":36,"x":144,"y":1224},{"durationMs":130,"h":36,"index":5,"w":36,"x":180,"y":1224}],"label":"Leave by the left wall","mode":"one-shot","next":"empty_left","place":"left","row":34,"settleFrames":[{"durationMs":65,"h":36,"w":36,"x":216,"y":1224},{"durationMs":65,"h":36,"w":36,"x":252,"y":1224}],"state":6},"leave_right":{"anchor":{"x":18,"y":20},"description":"A hop, then back into Nowhere through the right wall.","frameCount":6,"frames":[{"durationMs":130,"h":36,"index":0,"w":36,"x":0,"y":1260},{"durationMs":130,"h":36,"index":1,"w":36,"x":36,"y":1260},{"durationMs":130,"h":36,"index":2,"w":36,"x":72,"y":1260},{"durationMs":130,"h":36,"index":3,"w":36,"x":108,"y":1260},{"durationMs":130,"h":36,"index":4,"w":36,"x":144,"y":1260},{"durationMs":130,"h":36,"index":5,"w":36,"x":180,"y":1260}],"label":"Leave by the right wall","mode":"one-shot","next":"empty_right","place":"right","row":35,"settleFrames":[{"durationMs":65,"h":36,"w":36,"x":216,"y":1260},{"durationMs":65,"h":36,"w":36,"x":252,"y":1260}],"state":6},"love":{"anchor":{"x":18,"y":20},"description":"Leaning toward a heart that rises and beats.","frameCount":6,"frames":[{"durationMs":175,"h":36,"index":0,"w":36,"x":0,"y":1692},{"durationMs":175,"h":36,"index":1,"w":36,"x":36,"y":1692},{"durationMs":175,"h":36,"index":2,"w":36,"x":72,"y":1692},{"durationMs":175,"h":36,"index":3,"w":36,"x":108,"y":1692},{"durationMs":175,"h":36,"index":4,"w":36,"x":144,"y":1692},{"durationMs":175,"h":36,"index":5,"w":36,"x":180,"y":1692}],"inBetweenEvery":[2,4],"inBetweens":["love_blink","love_look"],"label":"Affectionate","mode":"loop","next":"love","place":"floor","row":47,"settleFrames":[{"durationMs":65,"h":36,"w":36,"x":216,"y":1692},{"durationMs":65,"h":36,"w":36,"x":252,"y":1692}],"state":9,"still":3},"love_blink":{"anchor":{"x":18,"y":20},"between":"love","description":"A double blink.","frameCount":6,"frames":[{"durationMs":175,"h":36,"index":0,"w":36,"x":0,"y":1728},{"durationMs":90,"h":36,"index":1,"w":36,"x":36,"y":1728},{"durationMs":175,"h":36,"index":2,"w":36,"x":72,"y":1728},{"durationMs":90,"h":36,"index":3,"w":36,"x":108,"y":1728},{"durationMs":175,"h":36,"index":4,"w":36,"x":144,"y":1728},{"durationMs":175,"h":36,"index":5,"w":36,"x":180,"y":1728}],"label":"Affectionate: blink twice","mode":"one-shot","next":"love","place":"floor","row":48,"settleFrames":[],"state":9},"love_blink_ceiling":{"anchor":{"x":18,"y":20},"between":"love_ceiling","description":"A double blink. On the ceiling, the props obey gravity.","frameCount":6,"frames":[{"durationMs":175,"h":36,"index":0,"w":36,"x":0,"y":1764},{"durationMs":90,"h":36,"index":1,"w":36,"x":36,"y":1764},{"durationMs":175,"h":36,"index":2,"w":36,"x":72,"y":1764},{"durationMs":90,"h":36,"index":3,"w":36,"x":108,"y":1764},{"durationMs":175,"h":36,"index":4,"w":36,"x":144,"y":1764},{"durationMs":175,"h":36,"index":5,"w":36,"x":180,"y":1764}],"label":"Affectionate: blink twice, on the ceiling","mode":"one-shot","next":"love_ceiling","place":"ceiling","row":49,"settleFrames":[],"state":9},"love_blink_left":{"anchor":{"x":18,"y":20},"between":"love_left","description":"A double blink. On the left wall, the props obey gravity.","frameCount":6,"frames":[{"durationMs":175,"h":36,"index":0,"w":36,"x":0,"y":1800},{"durationMs":90,"h":36,"index":1,"w":36,"x":36,"y":1800},{"durationMs":175,"h":36,"index":2,"w":36,"x":72,"y":1800},{"durationMs":90,"h":36,"index":3,"w":36,"x":108,"y":1800},{"durationMs":175,"h":36,"index":4,"w":36,"x":144,"y":1800},{"durationMs":175,"h":36,"index":5,"w":36,"x":180,"y":1800}],"label":"Affectionate: blink twice, on the left wall","mode":"one-shot","next":"love_left","place":"left","row":50,"settleFrames":[],"state":9},"love_blink_right":{"anchor":{"x":18,"y":20},"between":"love_right","description":"A double blink. On the right wall, the props obey gravity.","frameCount":6,"frames":[{"durationMs":175,"h":36,"index":0,"w":36,"x":0,"y":1836},{"durationMs":90,"h":36,"index":1,"w":36,"x":36,"y":1836},{"durationMs":175,"h":36,"index":2,"w":36,"x":72,"y":1836},{"durationMs":90,"h":36,"index":3,"w":36,"x":108,"y":1836},{"durationMs":175,"h":36,"index":4,"w":36,"x":144,"y":1836},{"durationMs":175,"h":36,"index":5,"w":36,"x":180,"y":1836}],"label":"Affectionate: blink twice, on the right wall","mode":"one-shot","next":"love_right","place":"right","row":51,"settleFrames":[],"state":9},"love_ceiling":{"anchor":{"x":18,"y":20},"description":"Leaning toward a heart that rises and beats. On the ceiling, the props obey gravity.","frameCount":6,"frames":[{"durationMs":175,"h":36,"index":0,"w":36,"x":0,"y":1872},{"durationMs":175,"h":36,"index":1,"w":36,"x":36,"y":1872},{"durationMs":175,"h":36,"index":2,"w":36,"x":72,"y":1872},{"durationMs":175,"h":36,"index":3,"w":36,"x":108,"y":1872},{"durationMs":175,"h":36,"index":4,"w":36,"x":144,"y":1872},{"durationMs":175,"h":36,"index":5,"w":36,"x":180,"y":1872}],"inBetweenEvery":[2,4],"inBetweens":["love_blink_ceiling","love_look_ceiling"],"label":"Affectionate, on the ceiling","mode":"loop","next":"love_ceiling","place":"ceiling","row":52,"settleFrames":[{"durationMs":65,"h":36,"w":36,"x":216,"y":1872},{"durationMs":65,"h":36,"w":36,"x":252,"y":1872}],"state":9,"still":3},"love_left":{"anchor":{"x":18,"y":20},"description":"Leaning toward a heart that rises and beats. On the left wall, the props obey gravity.","frameCount":6,"frames":[{"durationMs":175,"h":36,"index":0,"w":36,"x":0,"y":1908},{"durationMs":175,"h":36,"index":1,"w":36,"x":36,"y":1908},{"durationMs":175,"h":36,"index":2,"w":36,"x":72,"y":1908},{"durationMs":175,"h":36,"index":3,"w":36,"x":108,"y":1908},{"durationMs":175,"h":36,"index":4,"w":36,"x":144,"y":1908},{"durationMs":175,"h":36,"index":5,"w":36,"x":180,"y":1908}],"inBetweenEvery":[2,4],"inBetweens":["love_blink_left","love_look_left"],"label":"Affectionate, on the left wall","mode":"loop","next":"love_left","place":"left","row":53,"settleFrames":[{"durationMs":65,"h":36,"w":36,"x":216,"y":1908},{"durationMs":65,"h":36,"w":36,"x":252,"y":1908}],"state":9,"still":3},"love_look":{"anchor":{"x":18,"y":20},"between":"love","description":"A look left, then right.","frameCount":8,"frames":[{"durationMs":175,"h":36,"index":0,"w":36,"x":0,"y":1944},{"durationMs":175,"h":36,"index":1,"w":36,"x":36,"y":1944},{"durationMs":175,"h":36,"index":2,"w":36,"x":72,"y":1944},{"durationMs":175,"h":36,"index":3,"w":36,"x":108,"y":1944},{"durationMs":175,"h":36,"index":4,"w":36,"x":144,"y":1944},{"durationMs":175,"h":36,"index":5,"w":36,"x":180,"y":1944},{"durationMs":175,"h":36,"index":6,"w":36,"x":216,"y":1944},{"durationMs":175,"h":36,"index":7,"w":36,"x":252,"y":1944}],"label":"Affectionate: look around","mode":"one-shot","next":"love","place":"floor","row":54,"settleFrames":[],"state":9},"love_look_ceiling":{"anchor":{"x":18,"y":20},"between":"love_ceiling","description":"A look left, then right. On the ceiling, the props obey gravity.","frameCount":8,"frames":[{"durationMs":175,"h":36,"index":0,"w":36,"x":0,"y":1980},{"durationMs":175,"h":36,"index":1,"w":36,"x":36,"y":1980},{"durationMs":175,"h":36,"index":2,"w":36,"x":72,"y":1980},{"durationMs":175,"h":36,"index":3,"w":36,"x":108,"y":1980},{"durationMs":175,"h":36,"index":4,"w":36,"x":144,"y":1980},{"durationMs":175,"h":36,"index":5,"w":36,"x":180,"y":1980},{"durationMs":175,"h":36,"index":6,"w":36,"x":216,"y":1980},{"durationMs":175,"h":36,"index":7,"w":36,"x":252,"y":1980}],"label":"Affectionate: look around, on the ceiling","mode":"one-shot","next":"love_ceiling","place":"ceiling","row":55,"settleFrames":[],"state":9},"love_look_left":{"anchor":{"x":18,"y":20},"between":"love_left","description":"A look left, then right. On the left wall, the props obey gravity.","frameCount":8,"frames":[{"durationMs":175,"h":36,"index":0,"w":36,"x":0,"y":2016},{"durationMs":175,"h":36,"index":1,"w":36,"x":36,"y":2016},{"durationMs":175,"h":36,"index":2,"w":36,"x":72,"y":2016},{"durationMs":175,"h":36,"index":3,"w":36,"x":108,"y":2016},{"durationMs":175,"h":36,"index":4,"w":36,"x":144,"y":2016},{"durationMs":175,"h":36,"index":5,"w":36,"x":180,"y":2016},{"durationMs":175,"h":36,"index":6,"w":36,"x":216,"y":2016},{"durationMs":175,"h":36,"index":7,"w":36,"x":252,"y":2016}],"label":"Affectionate: look around, on the left wall","mode":"one-shot","next":"love_left","place":"left","row":56,"settleFrames":[],"state":9},"love_look_right":{"anchor":{"x":18,"y":20},"between":"love_right","description":"A look left, then right. On the right wall, the props obey gravity.","frameCount":8,"frames":[{"durationMs":175,"h":36,"index":0,"w":36,"x":0,"y":2052},{"durationMs":175,"h":36,"index":1,"w":36,"x":36,"y":2052},{"durationMs":175,"h":36,"index":2,"w":36,"x":72,"y":2052},{"durationMs":175,"h":36,"index":3,"w":36,"x":108,"y":2052},{"durationMs":175,"h":36,"index":4,"w":36,"x":144,"y":2052},{"durationMs":175,"h":36,"index":5,"w":36,"x":180,"y":2052},{"durationMs":175,"h":36,"index":6,"w":36,"x":216,"y":2052},{"durationMs":175,"h":36,"index":7,"w":36,"x":252,"y":2052}],"label":"Affectionate: look around, on the right wall","mode":"one-shot","next":"love_right","place":"right","row":57,"settleFrames":[],"state":9},"love_right":{"anchor":{"x":18,"y":20},"description":"Leaning toward a heart that rises and beats. On the right wall, the props obey gravity.","frameCount":6,"frames":[{"durationMs":175,"h":36,"index":0,"w":36,"x":0,"y":2088},{"durationMs":175,"h":36,"index":1,"w":36,"x":36,"y":2088},{"durationMs":175,"h":36,"index":2,"w":36,"x":72,"y":2088},{"durationMs":175,"h":36,"index":3,"w":36,"x":108,"y":2088},{"durationMs":175,"h":36,"index":4,"w":36,"x":144,"y":2088},{"durationMs":175,"h":36,"index":5,"w":36,"x":180,"y":2088}],"inBetweenEvery":[2,4],"inBetweens":["love_blink_right","love_look_right"],"label":"Affectionate, on the right wall","mode":"loop","next":"love_right","place":"right","row":58,"settleFrames":[{"durationMs":65,"h":36,"w":36,"x":216,"y":2088},{"durationMs":65,"h":36,"w":36,"x":252,"y":2088}],"state":9,"still":3},"no_hole":{"anchor":{"x":18,"y":20},"description":"Nothing at all: before Nowhere opens, and after it closes.","frameCount":6,"frames":[{"durationMs":150,"h":36,"index":0,"w":36,"x":0,"y":216},{"durationMs":150,"h":36,"index":1,"w":36,"x":36,"y":216},{"durationMs":150,"h":36,"index":2,"w":36,"x":72,"y":216},{"durationMs":150,"h":36,"index":3,"w":36,"x":108,"y":216},{"durationMs":150,"h":36,"index":4,"w":36,"x":144,"y":216},{"durationMs":150,"h":36,"index":5,"w":36,"x":180,"y":216}],"label":"No hole","mode":"static","next":"no_hole","place":"floor","row":6,"settleFrames":[],"state":1,"still":0},"nowhere_watching":{"anchor":{"x":18,"y":20},"description":"Empty, until two eyes look out of the dark, look around, blink and go.","frameCount":7,"frames":[{"durationMs":2200,"h":36,"index":0,"w":36,"x":0,"y":252},{"durationMs":900,"h":36,"index":1,"w":36,"x":36,"y":252},{"durationMs":500,"h":36,"index":2,"w":36,"x":72,"y":252},{"durationMs":300,"h":36,"index":3,"w":36,"x":108,"y":252},{"durationMs":110,"h":36,"index":4,"w":36,"x":144,"y":252},{"durationMs":700,"h":36,"index":5,"w":36,"x":180,"y":252},{"durationMs":1600,"h":36,"index":6,"w":36,"x":216,"y":252}],"inBetweenEvery":[2,4],"inBetweens":["nowhere_watching_other_way"],"label":"Eyes in Nowhere","mode":"loop","next":"nowhere_watching","place":"floor","row":7,"settleFrames":[],"state":1,"still":1},"nowhere_watching_other_way":{"anchor":{"x":18,"y":20},"between":"nowhere_watching","description":"The eyes look right first, blink twice.","frameCount":8,"frames":[{"durationMs":900,"h":36,"index":0,"w":36,"x":0,"y":288},{"durationMs":600,"h":36,"index":1,"w":36,"x":36,"y":288},{"durationMs":600,"h":36,"index":2,"w":36,"x":72,"y":288},{"durationMs":100,"h":36,"index":3,"w":36,"x":108,"y":288},{"durationMs":200,"h":36,"index":4,"w":36,"x":144,"y":288},{"durationMs":100,"h":36,"index":5,"w":36,"x":180,"y":288},{"durationMs":400,"h":36,"index":6,"w":36,"x":216,"y":288},{"durationMs":900,"h":36,"index":7,"w":36,"x":252,"y":288}],"label":"Eyes in Nowhere: the other way","mode":"one-shot","next":"nowhere_watching","place":"floor","row":8,"settleFrames":[],"state":1},"party":{"anchor":{"x":18,"y":20},"description":"Party hat, confetti falling.","frameCount":12,"frames":[{"durationMs":145,"h":36,"index":0,"w":36,"x":0,"y":4644},{"durationMs":145,"h":36,"index":1,"w":36,"x":36,"y":4644},{"durationMs":145,"h":36,"index":2,"w":36,"x":72,"y":4644},{"durationMs":145,"h":36,"index":3,"w":36,"x":108,"y":4644},{"durationMs":145,"h":36,"index":4,"w":36,"x":144,"y":4644},{"durationMs":145,"h":36,"index":5,"w":36,"x":180,"y":4644},{"durationMs":145,"h":36,"index":6,"w":36,"x":216,"y":4644},{"durationMs":145,"h":36,"index":7,"w":36,"x":252,"y":4644},{"durationMs":145,"h":36,"index":8,"w":36,"x":288,"y":4644},{"durationMs":145,"h":36,"index":9,"w":36,"x":324,"y":4644},{"durationMs":145,"h":36,"index":10,"w":36,"x":360,"y":4644},{"durationMs":145,"h":36,"index":11,"w":36,"x":396,"y":4644}],"inBetweenEvery":[2,4],"inBetweens":["party_blink","party_look"],"label":"Celebrating","mode":"loop","next":"party","place":"floor","row":129,"settleFrames":[{"durationMs":65,"h":36,"w":36,"x":432,"y":4644},{"durationMs":65,"h":36,"w":36,"x":468,"y":4644}],"state":19,"still":0},"party_blink":{"anchor":{"x":18,"y":20},"between":"party","description":"A double blink.","frameCount":6,"frames":[{"durationMs":145,"h":36,"index":0,"w":36,"x":0,"y":4680},{"durationMs":90,"h":36,"index":1,"w":36,"x":36,"y":4680},{"durationMs":145,"h":36,"index":2,"w":36,"x":72,"y":4680},{"durationMs":90,"h":36,"index":3,"w":36,"x":108,"y":4680},{"durationMs":145,"h":36,"index":4,"w":36,"x":144,"y":4680},{"durationMs":145,"h":36,"index":5,"w":36,"x":180,"y":4680}],"label":"Celebrating: blink twice","mode":"one-shot","next":"party","place":"floor","row":130,"settleFrames":[],"state":19},"party_blink_ceiling":{"anchor":{"x":18,"y":20},"between":"party_ceiling","description":"A double blink. On the ceiling, the props obey gravity.","frameCount":6,"frames":[{"durationMs":145,"h":36,"index":0,"w":36,"x":0,"y":4716},{"durationMs":90,"h":36,"index":1,"w":36,"x":36,"y":4716},{"durationMs":145,"h":36,"index":2,"w":36,"x":72,"y":4716},{"durationMs":90,"h":36,"index":3,"w":36,"x":108,"y":4716},{"durationMs":145,"h":36,"index":4,"w":36,"x":144,"y":4716},{"durationMs":145,"h":36,"index":5,"w":36,"x":180,"y":4716}],"label":"Celebrating: blink twice, on the ceiling","mode":"one-shot","next":"party_ceiling","place":"ceiling","row":131,"settleFrames":[],"state":19},"party_blink_left":{"anchor":{"x":18,"y":20},"between":"party_left","description":"A double blink. On the left wall, the props obey gravity.","frameCount":6,"frames":[{"durationMs":145,"h":36,"index":0,"w":36,"x":0,"y":4752},{"durationMs":90,"h":36,"index":1,"w":36,"x":36,"y":4752},{"durationMs":145,"h":36,"index":2,"w":36,"x":72,"y":4752},{"durationMs":90,"h":36,"index":3,"w":36,"x":108,"y":4752},{"durationMs":145,"h":36,"index":4,"w":36,"x":144,"y":4752},{"durationMs":145,"h":36,"index":5,"w":36,"x":180,"y":4752}],"label":"Celebrating: blink twice, on the left wall","mode":"one-shot","next":"party_left","place":"left","row":132,"settleFrames":[],"state":19},"party_blink_right":{"anchor":{"x":18,"y":20},"between":"party_right","description":"A double blink. On the right wall, the props obey gravity.","frameCount":6,"frames":[{"durationMs":145,"h":36,"index":0,"w":36,"x":0,"y":4788},{"durationMs":90,"h":36,"index":1,"w":36,"x":36,"y":4788},{"durationMs":145,"h":36,"index":2,"w":36,"x":72,"y":4788},{"durationMs":90,"h":36,"index":3,"w":36,"x":108,"y":4788},{"durationMs":145,"h":36,"index":4,"w":36,"x":144,"y":4788},{"durationMs":145,"h":36,"index":5,"w":36,"x":180,"y":4788}],"label":"Celebrating: blink twice, on the right wall","mode":"one-shot","next":"party_right","place":"right","row":133,"settleFrames":[],"state":19},"party_ceiling":{"anchor":{"x":18,"y":20},"description":"Party hat, confetti falling. On the ceiling, the props obey gravity.","frameCount":12,"frames":[{"durationMs":145,"h":36,"index":0,"w":36,"x":0,"y":4824},{"durationMs":145,"h":36,"index":1,"w":36,"x":36,"y":4824},{"durationMs":145,"h":36,"index":2,"w":36,"x":72,"y":4824},{"durationMs":145,"h":36,"index":3,"w":36,"x":108,"y":4824},{"durationMs":145,"h":36,"index":4,"w":36,"x":144,"y":4824},{"durationMs":145,"h":36,"index":5,"w":36,"x":180,"y":4824},{"durationMs":145,"h":36,"index":6,"w":36,"x":216,"y":4824},{"durationMs":145,"h":36,"index":7,"w":36,"x":252,"y":4824},{"durationMs":145,"h":36,"index":8,"w":36,"x":288,"y":4824},{"durationMs":145,"h":36,"index":9,"w":36,"x":324,"y":4824},{"durationMs":145,"h":36,"index":10,"w":36,"x":360,"y":4824},{"durationMs":145,"h":36,"index":11,"w":36,"x":396,"y":4824}],"inBetweenEvery":[2,4],"inBetweens":["party_blink_ceiling","party_look_ceiling"],"label":"Celebrating, on the ceiling","mode":"loop","next":"party_ceiling","place":"ceiling","row":134,"settleFrames":[{"durationMs":65,"h":36,"w":36,"x":432,"y":4824},{"durationMs":65,"h":36,"w":36,"x":468,"y":4824}],"state":19,"still":0},"party_left":{"anchor":{"x":18,"y":20},"description":"Party hat, confetti falling. On the left wall, the props obey gravity.","frameCount":12,"frames":[{"durationMs":145,"h":36,"index":0,"w":36,"x":0,"y":4860},{"durationMs":145,"h":36,"index":1,"w":36,"x":36,"y":4860},{"durationMs":145,"h":36,"index":2,"w":36,"x":72,"y":4860},{"durationMs":145,"h":36,"index":3,"w":36,"x":108,"y":4860},{"durationMs":145,"h":36,"index":4,"w":36,"x":144,"y":4860},{"durationMs":145,"h":36,"index":5,"w":36,"x":180,"y":4860},{"durationMs":145,"h":36,"index":6,"w":36,"x":216,"y":4860},{"durationMs":145,"h":36,"index":7,"w":36,"x":252,"y":4860},{"durationMs":145,"h":36,"index":8,"w":36,"x":288,"y":4860},{"durationMs":145,"h":36,"index":9,"w":36,"x":324,"y":4860},{"durationMs":145,"h":36,"index":10,"w":36,"x":360,"y":4860},{"durationMs":145,"h":36,"index":11,"w":36,"x":396,"y":4860}],"inBetweenEvery":[2,4],"inBetweens":["party_blink_left","party_look_left"],"label":"Celebrating, on the left wall","mode":"loop","next":"party_left","place":"left","row":135,"settleFrames":[{"durationMs":65,"h":36,"w":36,"x":432,"y":4860},{"durationMs":65,"h":36,"w":36,"x":468,"y":4860}],"state":19,"still":0},"party_look":{"anchor":{"x":18,"y":20},"between":"party","description":"A look left, then right.","frameCount":8,"frames":[{"durationMs":160,"h":36,"index":0,"w":36,"x":0,"y":4896},{"durationMs":160,"h":36,"index":1,"w":36,"x":36,"y":4896},{"durationMs":160,"h":36,"index":2,"w":36,"x":72,"y":4896},{"durationMs":160,"h":36,"index":3,"w":36,"x":108,"y":4896},{"durationMs":160,"h":36,"index":4,"w":36,"x":144,"y":4896},{"durationMs":160,"h":36,"index":5,"w":36,"x":180,"y":4896},{"durationMs":160,"h":36,"index":6,"w":36,"x":216,"y":4896},{"durationMs":160,"h":36,"index":7,"w":36,"x":252,"y":4896}],"label":"Celebrating: look around","mode":"one-shot","next":"party","place":"floor","row":136,"settleFrames":[],"state":19},"party_look_ceiling":{"anchor":{"x":18,"y":20},"between":"party_ceiling","description":"A look left, then right. On the ceiling, the props obey gravity.","frameCount":8,"frames":[{"durationMs":160,"h":36,"index":0,"w":36,"x":0,"y":4932},{"durationMs":160,"h":36,"index":1,"w":36,"x":36,"y":4932},{"durationMs":160,"h":36,"index":2,"w":36,"x":72,"y":4932},{"durationMs":160,"h":36,"index":3,"w":36,"x":108,"y":4932},{"durationMs":160,"h":36,"index":4,"w":36,"x":144,"y":4932},{"durationMs":160,"h":36,"index":5,"w":36,"x":180,"y":4932},{"durationMs":160,"h":36,"index":6,"w":36,"x":216,"y":4932},{"durationMs":160,"h":36,"index":7,"w":36,"x":252,"y":4932}],"label":"Celebrating: look around, on the ceiling","mode":"one-shot","next":"party_ceiling","place":"ceiling","row":137,"settleFrames":[],"state":19},"party_look_left":{"anchor":{"x":18,"y":20},"between":"party_left","description":"A look left, then right. On the left wall, the props obey gravity.","frameCount":8,"frames":[{"durationMs":160,"h":36,"index":0,"w":36,"x":0,"y":4968},{"durationMs":160,"h":36,"index":1,"w":36,"x":36,"y":4968},{"durationMs":160,"h":36,"index":2,"w":36,"x":72,"y":4968},{"durationMs":160,"h":36,"index":3,"w":36,"x":108,"y":4968},{"durationMs":160,"h":36,"index":4,"w":36,"x":144,"y":4968},{"durationMs":160,"h":36,"index":5,"w":36,"x":180,"y":4968},{"durationMs":160,"h":36,"index":6,"w":36,"x":216,"y":4968},{"durationMs":160,"h":36,"index":7,"w":36,"x":252,"y":4968}],"label":"Celebrating: look around, on the left wall","mode":"one-shot","next":"party_left","place":"left","row":138,"settleFrames":[],"state":19},"party_look_right":{"anchor":{"x":18,"y":20},"between":"party_right","description":"A look left, then right. On the right wall, the props obey gravity.","frameCount":8,"frames":[{"durationMs":160,"h":36,"index":0,"w":36,"x":0,"y":5004},{"durationMs":160,"h":36,"index":1,"w":36,"x":36,"y":5004},{"durationMs":160,"h":36,"index":2,"w":36,"x":72,"y":5004},{"durationMs":160,"h":36,"index":3,"w":36,"x":108,"y":5004},{"durationMs":160,"h":36,"index":4,"w":36,"x":144,"y":5004},{"durationMs":160,"h":36,"index":5,"w":36,"x":180,"y":5004},{"durationMs":160,"h":36,"index":6,"w":36,"x":216,"y":5004},{"durationMs":160,"h":36,"index":7,"w":36,"x":252,"y":5004}],"label":"Celebrating: look around, on the right wall","mode":"one-shot","next":"party_right","place":"right","row":139,"settleFrames":[],"state":19},"party_right":{"anchor":{"x":18,"y":20},"description":"Party hat, confetti falling. On the right wall, the props obey gravity.","frameCount":12,"frames":[{"durationMs":145,"h":36,"index":0,"w":36,"x":0,"y":5040},{"durationMs":145,"h":36,"index":1,"w":36,"x":36,"y":5040},{"durationMs":145,"h":36,"index":2,"w":36,"x":72,"y":5040},{"durationMs":145,"h":36,"index":3,"w":36,"x":108,"y":5040},{"durationMs":145,"h":36,"index":4,"w":36,"x":144,"y":5040},{"durationMs":145,"h":36,"index":5,"w":36,"x":180,"y":5040},{"durationMs":145,"h":36,"index":6,"w":36,"x":216,"y":5040},{"durationMs":145,"h":36,"index":7,"w":36,"x":252,"y":5040},{"durationMs":145,"h":36,"index":8,"w":36,"x":288,"y":5040},{"durationMs":145,"h":36,"index":9,"w":36,"x":324,"y":5040},{"durationMs":145,"h":36,"index":10,"w":36,"x":360,"y":5040},{"durationMs":145,"h":36,"index":11,"w":36,"x":396,"y":5040}],"inBetweenEvery":[2,4],"inBetweens":["party_blink_right","party_look_right"],"label":"Celebrating, on the right wall","mode":"loop","next":"party_right","place":"right","row":140,"settleFrames":[{"durationMs":65,"h":36,"w":36,"x":432,"y":5040},{"durationMs":65,"h":36,"w":36,"x":468,"y":5040}],"state":19,"still":0},"portal_enter":{"anchor":{"x":18,"y":20},"description":"Heavy-lidded, a blink, a sigh, then down into Nowhere.","frameCount":9,"frames":[{"durationMs":500,"h":36,"index":0,"w":36,"x":0,"y":1296},{"durationMs":160,"h":36,"index":1,"w":36,"x":36,"y":1296},{"durationMs":400,"h":36,"index":2,"w":36,"x":72,"y":1296},{"durationMs":300,"h":36,"index":3,"w":36,"x":108,"y":1296},{"durationMs":200,"h":36,"index":4,"w":36,"x":144,"y":1296},{"durationMs":130,"h":36,"index":5,"w":36,"x":180,"y":1296},{"durationMs":130,"h":36,"index":6,"w":36,"x":216,"y":1296},{"durationMs":130,"h":36,"index":7,"w":36,"x":252,"y":1296},{"durationMs":130,"h":36,"index":8,"w":36,"x":288,"y":1296}],"label":"Bored","mode":"one-shot","next":"empty_portal","place":"floor","row":36,"settleFrames":[{"durationMs":65,"h":36,"w":36,"x":324,"y":1296},{"durationMs":65,"h":36,"w":36,"x":360,"y":1296}],"state":6},"portal_exit":{"anchor":{"x":18,"y":20},"description":"Rises to a peek over the rim, ticks pop, a look each way, then up.","frameCount":9,"frames":[{"durationMs":100,"h":36,"index":0,"w":36,"x":0,"y":396},{"durationMs":90,"h":36,"index":1,"w":36,"x":36,"y":396},{"durationMs":90,"h":36,"index":2,"w":36,"x":72,"y":396},{"durationMs":240,"h":36,"index":3,"w":36,"x":108,"y":396},{"durationMs":240,"h":36,"index":4,"w":36,"x":144,"y":396},{"durationMs":200,"h":36,"index":5,"w":36,"x":180,"y":396},{"durationMs":200,"h":36,"index":6,"w":36,"x":216,"y":396},{"durationMs":130,"h":36,"index":7,"w":36,"x":252,"y":396},{"durationMs":130,"h":36,"index":8,"w":36,"x":288,"y":396}],"label":"Peeking","mode":"one-shot","next":"idle","place":"floor","row":11,"settleFrames":[{"durationMs":65,"h":36,"w":36,"x":324,"y":396},{"durationMs":65,"h":36,"w":36,"x":360,"y":396}],"state":2},"reading":{"anchor":{"x":18,"y":20},"description":"A letter beside him; his eyes scan its lines.","frameCount":8,"frames":[{"durationMs":600,"h":36,"index":0,"w":36,"x":0,"y":2916},{"durationMs":400,"h":36,"index":1,"w":36,"x":36,"y":2916},{"durationMs":500,"h":36,"index":2,"w":36,"x":72,"y":2916},{"durationMs":400,"h":36,"index":3,"w":36,"x":108,"y":2916},{"durationMs":120,"h":36,"index":4,"w":36,"x":144,"y":2916},{"durationMs":500,"h":36,"index":5,"w":36,"x":180,"y":2916},{"durationMs":300,"h":36,"index":6,"w":36,"x":216,"y":2916},{"durationMs":400,"h":36,"index":7,"w":36,"x":252,"y":2916}],"inBetweenEvery":[2,4],"inBetweens":["reading_turn"],"label":"Reading","mode":"loop","next":"reading","place":"floor","row":81,"settleFrames":[{"durationMs":65,"h":36,"w":36,"x":288,"y":2916},{"durationMs":65,"h":36,"w":36,"x":324,"y":2916}],"state":11,"still":0},"reading_ceiling":{"anchor":{"x":18,"y":20},"description":"A letter beside him; his eyes scan its lines. On the ceiling, the props obey gravity.","frameCount":8,"frames":[{"durationMs":600,"h":36,"index":0,"w":36,"x":0,"y":2952},{"durationMs":400,"h":36,"index":1,"w":36,"x":36,"y":2952},{"durationMs":500,"h":36,"index":2,"w":36,"x":72,"y":2952},{"durationMs":400,"h":36,"index":3,"w":36,"x":108,"y":2952},{"durationMs":120,"h":36,"index":4,"w":36,"x":144,"y":2952},{"durationMs":500,"h":36,"index":5,"w":36,"x":180,"y":2952},{"durationMs":300,"h":36,"index":6,"w":36,"x":216,"y":2952},{"durationMs":400,"h":36,"index":7,"w":36,"x":252,"y":2952}],"inBetweenEvery":[2,4],"inBetweens":["reading_turn_ceiling"],"label":"Reading, on the ceiling","mode":"loop","next":"reading_ceiling","place":"ceiling","row":82,"settleFrames":[{"durationMs":65,"h":36,"w":36,"x":288,"y":2952},{"durationMs":65,"h":36,"w":36,"x":324,"y":2952}],"state":11,"still":0},"reading_left":{"anchor":{"x":18,"y":20},"description":"A letter beside him; his eyes scan its lines. On the left wall, the props obey gravity.","frameCount":8,"frames":[{"durationMs":600,"h":36,"index":0,"w":36,"x":0,"y":2988},{"durationMs":400,"h":36,"index":1,"w":36,"x":36,"y":2988},{"durationMs":500,"h":36,"index":2,"w":36,"x":72,"y":2988},{"durationMs":400,"h":36,"index":3,"w":36,"x":108,"y":2988},{"durationMs":120,"h":36,"index":4,"w":36,"x":144,"y":2988},{"durationMs":500,"h":36,"index":5,"w":36,"x":180,"y":2988},{"durationMs":300,"h":36,"index":6,"w":36,"x":216,"y":2988},{"durationMs":400,"h":36,"index":7,"w":36,"x":252,"y":2988}],"inBetweenEvery":[2,4],"inBetweens":["reading_turn_left"],"label":"Reading, on the left wall","mode":"loop","next":"reading_left","place":"left","row":83,"settleFrames":[{"durationMs":65,"h":36,"w":36,"x":288,"y":2988},{"durationMs":65,"h":36,"w":36,"x":324,"y":2988}],"state":11,"still":0},"reading_right":{"anchor":{"x":18,"y":20},"description":"A letter beside him; his eyes scan its lines. On the right wall, the props obey gravity.","frameCount":8,"frames":[{"durationMs":600,"h":36,"index":0,"w":36,"x":0,"y":3024},{"durationMs":400,"h":36,"index":1,"w":36,"x":36,"y":3024},{"durationMs":500,"h":36,"index":2,"w":36,"x":72,"y":3024},{"durationMs":400,"h":36,"index":3,"w":36,"x":108,"y":3024},{"durationMs":120,"h":36,"index":4,"w":36,"x":144,"y":3024},{"durationMs":500,"h":36,"index":5,"w":36,"x":180,"y":3024},{"durationMs":300,"h":36,"index":6,"w":36,"x":216,"y":3024},{"durationMs":400,"h":36,"index":7,"w":36,"x":252,"y":3024}],"inBetweenEvery":[2,4],"inBetweens":["reading_turn_right"],"label":"Reading, on the right wall","mode":"loop","next":"reading_right","place":"right","row":84,"settleFrames":[{"durationMs":65,"h":36,"w":36,"x":288,"y":3024},{"durationMs":65,"h":36,"w":36,"x":324,"y":3024}],"state":11,"still":0},"reading_turn":{"anchor":{"x":18,"y":20},"between":"reading","description":"The page turns over.","frameCount":6,"frames":[{"durationMs":200,"h":36,"index":0,"w":36,"x":0,"y":3060},{"durationMs":90,"h":36,"index":1,"w":36,"x":36,"y":3060},{"durationMs":90,"h":36,"index":2,"w":36,"x":72,"y":3060},{"durationMs":90,"h":36,"index":3,"w":36,"x":108,"y":3060},{"durationMs":300,"h":36,"index":4,"w":36,"x":144,"y":3060},{"durationMs":200,"h":36,"index":5,"w":36,"x":180,"y":3060}],"label":"Reading: turn the page","mode":"one-shot","next":"reading","place":"floor","row":85,"settleFrames":[],"state":11},"reading_turn_ceiling":{"anchor":{"x":18,"y":20},"between":"reading_ceiling","description":"The page turns over. On the ceiling, the props obey gravity.","frameCount":6,"frames":[{"durationMs":200,"h":36,"index":0,"w":36,"x":0,"y":3096},{"durationMs":90,"h":36,"index":1,"w":36,"x":36,"y":3096},{"durationMs":90,"h":36,"index":2,"w":36,"x":72,"y":3096},{"durationMs":90,"h":36,"index":3,"w":36,"x":108,"y":3096},{"durationMs":300,"h":36,"index":4,"w":36,"x":144,"y":3096},{"durationMs":200,"h":36,"index":5,"w":36,"x":180,"y":3096}],"label":"Reading: turn the page, on the ceiling","mode":"one-shot","next":"reading_ceiling","place":"ceiling","row":86,"settleFrames":[],"state":11},"reading_turn_left":{"anchor":{"x":18,"y":20},"between":"reading_left","description":"The page turns over. On the left wall, the props obey gravity.","frameCount":6,"frames":[{"durationMs":200,"h":36,"index":0,"w":36,"x":0,"y":3132},{"durationMs":90,"h":36,"index":1,"w":36,"x":36,"y":3132},{"durationMs":90,"h":36,"index":2,"w":36,"x":72,"y":3132},{"durationMs":90,"h":36,"index":3,"w":36,"x":108,"y":3132},{"durationMs":300,"h":36,"index":4,"w":36,"x":144,"y":3132},{"durationMs":200,"h":36,"index":5,"w":36,"x":180,"y":3132}],"label":"Reading: turn the page, on the left wall","mode":"one-shot","next":"reading_left","place":"left","row":87,"settleFrames":[],"state":11},"reading_turn_right":{"anchor":{"x":18,"y":20},"between":"reading_right","description":"The page turns over. On the right wall, the props obey gravity.","frameCount":6,"frames":[{"durationMs":200,"h":36,"index":0,"w":36,"x":0,"y":3168},{"durationMs":90,"h":36,"index":1,"w":36,"x":36,"y":3168},{"durationMs":90,"h":36,"index":2,"w":36,"x":72,"y":3168},{"durationMs":90,"h":36,"index":3,"w":36,"x":108,"y":3168},{"durationMs":300,"h":36,"index":4,"w":36,"x":144,"y":3168},{"durationMs":200,"h":36,"index":5,"w":36,"x":180,"y":3168}],"label":"Reading: turn the page, on the right wall","mode":"one-shot","next":"reading_right","place":"right","row":88,"settleFrames":[],"state":11},"rocking":{"anchor":{"x":18,"y":20},"description":"Rocking side to side, dizzy, the Codex way.","frameCount":6,"frames":[{"durationMs":115,"h":36,"index":0,"w":36,"x":0,"y":3780},{"durationMs":115,"h":36,"index":1,"w":36,"x":36,"y":3780},{"durationMs":115,"h":36,"index":2,"w":36,"x":72,"y":3780},{"durationMs":115,"h":36,"index":3,"w":36,"x":108,"y":3780},{"durationMs":115,"h":36,"index":4,"w":36,"x":144,"y":3780},{"durationMs":115,"h":36,"index":5,"w":36,"x":180,"y":3780}],"inBetweenEvery":[2,4],"inBetweens":["rocking_blink","rocking_look"],"label":"Confused","mode":"loop","next":"rocking","place":"floor","row":105,"settleFrames":[{"durationMs":65,"h":36,"w":36,"x":216,"y":3780},{"durationMs":65,"h":36,"w":36,"x":252,"y":3780}],"state":17,"still":0},"rocking_blink":{"anchor":{"x":18,"y":20},"between":"rocking","description":"A double blink.","frameCount":6,"frames":[{"durationMs":140,"h":36,"index":0,"w":36,"x":0,"y":3816},{"durationMs":90,"h":36,"index":1,"w":36,"x":36,"y":3816},{"durationMs":140,"h":36,"index":2,"w":36,"x":72,"y":3816},{"durationMs":90,"h":36,"index":3,"w":36,"x":108,"y":3816},{"durationMs":140,"h":36,"index":4,"w":36,"x":144,"y":3816},{"durationMs":140,"h":36,"index":5,"w":36,"x":180,"y":3816}],"label":"Confused: blink twice","mode":"one-shot","next":"rocking","place":"floor","row":106,"settleFrames":[],"state":17},"rocking_blink_ceiling":{"anchor":{"x":18,"y":20},"between":"rocking_ceiling","description":"A double blink. On the ceiling, the props obey gravity.","frameCount":6,"frames":[{"durationMs":140,"h":36,"index":0,"w":36,"x":0,"y":3852},{"durationMs":90,"h":36,"index":1,"w":36,"x":36,"y":3852},{"durationMs":140,"h":36,"index":2,"w":36,"x":72,"y":3852},{"durationMs":90,"h":36,"index":3,"w":36,"x":108,"y":3852},{"durationMs":140,"h":36,"index":4,"w":36,"x":144,"y":3852},{"durationMs":140,"h":36,"index":5,"w":36,"x":180,"y":3852}],"label":"Confused: blink twice, on the ceiling","mode":"one-shot","next":"rocking_ceiling","place":"ceiling","row":107,"settleFrames":[],"state":17},"rocking_blink_left":{"anchor":{"x":18,"y":20},"between":"rocking_left","description":"A double blink. On the left wall, the props obey gravity.","frameCount":6,"frames":[{"durationMs":140,"h":36,"index":0,"w":36,"x":0,"y":3888},{"durationMs":90,"h":36,"index":1,"w":36,"x":36,"y":3888},{"durationMs":140,"h":36,"index":2,"w":36,"x":72,"y":3888},{"durationMs":90,"h":36,"index":3,"w":36,"x":108,"y":3888},{"durationMs":140,"h":36,"index":4,"w":36,"x":144,"y":3888},{"durationMs":140,"h":36,"index":5,"w":36,"x":180,"y":3888}],"label":"Confused: blink twice, on the left wall","mode":"one-shot","next":"rocking_left","place":"left","row":108,"settleFrames":[],"state":17},"rocking_blink_right":{"anchor":{"x":18,"y":20},"between":"rocking_right","description":"A double blink. On the right wall, the props obey gravity.","frameCount":6,"frames":[{"durationMs":140,"h":36,"index":0,"w":36,"x":0,"y":3924},{"durationMs":90,"h":36,"index":1,"w":36,"x":36,"y":3924},{"durationMs":140,"h":36,"index":2,"w":36,"x":72,"y":3924},{"durationMs":90,"h":36,"index":3,"w":36,"x":108,"y":3924},{"durationMs":140,"h":36,"index":4,"w":36,"x":144,"y":3924},{"durationMs":140,"h":36,"index":5,"w":36,"x":180,"y":3924}],"label":"Confused: blink twice, on the right wall","mode":"one-shot","next":"rocking_right","place":"right","row":109,"settleFrames":[],"state":17},"rocking_ceiling":{"anchor":{"x":18,"y":20},"description":"Rocking side to side, dizzy, the Codex way. On the ceiling, the props obey gravity.","frameCount":6,"frames":[{"durationMs":115,"h":36,"index":0,"w":36,"x":0,"y":3960},{"durationMs":115,"h":36,"index":1,"w":36,"x":36,"y":3960},{"durationMs":115,"h":36,"index":2,"w":36,"x":72,"y":3960},{"durationMs":115,"h":36,"index":3,"w":36,"x":108,"y":3960},{"durationMs":115,"h":36,"index":4,"w":36,"x":144,"y":3960},{"durationMs":115,"h":36,"index":5,"w":36,"x":180,"y":3960}],"inBetweenEvery":[2,4],"inBetweens":["rocking_blink_ceiling","rocking_look_ceiling"],"label":"Confused, on the ceiling","mode":"loop","next":"rocking_ceiling","place":"ceiling","row":110,"settleFrames":[{"durationMs":65,"h":36,"w":36,"x":216,"y":3960},{"durationMs":65,"h":36,"w":36,"x":252,"y":3960}],"state":17,"still":0},"rocking_left":{"anchor":{"x":18,"y":20},"description":"Rocking side to side, dizzy, the Codex way. On the left wall, the props obey gravity.","frameCount":6,"frames":[{"durationMs":115,"h":36,"index":0,"w":36,"x":0,"y":3996},{"durationMs":115,"h":36,"index":1,"w":36,"x":36,"y":3996},{"durationMs":115,"h":36,"index":2,"w":36,"x":72,"y":3996},{"durationMs":115,"h":36,"index":3,"w":36,"x":108,"y":3996},{"durationMs":115,"h":36,"index":4,"w":36,"x":144,"y":3996},{"durationMs":115,"h":36,"index":5,"w":36,"x":180,"y":3996}],"inBetweenEvery":[2,4],"inBetweens":["rocking_blink_left","rocking_look_left"],"label":"Confused, on the left wall","mode":"loop","next":"rocking_left","place":"left","row":111,"settleFrames":[{"durationMs":65,"h":36,"w":36,"x":216,"y":3996},{"durationMs":65,"h":36,"w":36,"x":252,"y":3996}],"state":17,"still":0},"rocking_look":{"anchor":{"x":18,"y":20},"between":"rocking","description":"A look left, then right.","frameCount":8,"frames":[{"durationMs":160,"h":36,"index":0,"w":36,"x":0,"y":4032},{"durationMs":160,"h":36,"index":1,"w":36,"x":36,"y":4032},{"durationMs":160,"h":36,"index":2,"w":36,"x":72,"y":4032},{"durationMs":160,"h":36,"index":3,"w":36,"x":108,"y":4032},{"durationMs":160,"h":36,"index":4,"w":36,"x":144,"y":4032},{"durationMs":160,"h":36,"index":5,"w":36,"x":180,"y":4032},{"durationMs":160,"h":36,"index":6,"w":36,"x":216,"y":4032},{"durationMs":160,"h":36,"index":7,"w":36,"x":252,"y":4032}],"label":"Confused: look around","mode":"one-shot","next":"rocking","place":"floor","row":112,"settleFrames":[],"state":17},"rocking_look_ceiling":{"anchor":{"x":18,"y":20},"between":"rocking_ceiling","description":"A look left, then right. On the ceiling, the props obey gravity.","frameCount":8,"frames":[{"durationMs":160,"h":36,"index":0,"w":36,"x":0,"y":4068},{"durationMs":160,"h":36,"index":1,"w":36,"x":36,"y":4068},{"durationMs":160,"h":36,"index":2,"w":36,"x":72,"y":4068},{"durationMs":160,"h":36,"index":3,"w":36,"x":108,"y":4068},{"durationMs":160,"h":36,"index":4,"w":36,"x":144,"y":4068},{"durationMs":160,"h":36,"index":5,"w":36,"x":180,"y":4068},{"durationMs":160,"h":36,"index":6,"w":36,"x":216,"y":4068},{"durationMs":160,"h":36,"index":7,"w":36,"x":252,"y":4068}],"label":"Confused: look around, on the ceiling","mode":"one-shot","next":"rocking_ceiling","place":"ceiling","row":113,"settleFrames":[],"state":17},"rocking_look_left":{"anchor":{"x":18,"y":20},"between":"rocking_left","description":"A look left, then right. On the left wall, the props obey gravity.","frameCount":8,"frames":[{"durationMs":160,"h":36,"index":0,"w":36,"x":0,"y":4104},{"durationMs":160,"h":36,"index":1,"w":36,"x":36,"y":4104},{"durationMs":160,"h":36,"index":2,"w":36,"x":72,"y":4104},{"durationMs":160,"h":36,"index":3,"w":36,"x":108,"y":4104},{"durationMs":160,"h":36,"index":4,"w":36,"x":144,"y":4104},{"durationMs":160,"h":36,"index":5,"w":36,"x":180,"y":4104},{"durationMs":160,"h":36,"index":6,"w":36,"x":216,"y":4104},{"durationMs":160,"h":36,"index":7,"w":36,"x":252,"y":4104}],"label":"Confused: look around, on the left wall","mode":"one-shot","next":"rocking_left","place":"left","row":114,"settleFrames":[],"state":17},"rocking_look_right":{"anchor":{"x":18,"y":20},"between":"rocking_right","description":"A look left, then right. On the right wall, the props obey gravity.","frameCount":8,"frames":[{"durationMs":160,"h":36,"index":0,"w":36,"x":0,"y":4140},{"durationMs":160,"h":36,"index":1,"w":36,"x":36,"y":4140},{"durationMs":160,"h":36,"index":2,"w":36,"x":72,"y":4140},{"durationMs":160,"h":36,"index":3,"w":36,"x":108,"y":4140},{"durationMs":160,"h":36,"index":4,"w":36,"x":144,"y":4140},{"durationMs":160,"h":36,"index":5,"w":36,"x":180,"y":4140},{"durationMs":160,"h":36,"index":6,"w":36,"x":216,"y":4140},{"durationMs":160,"h":36,"index":7,"w":36,"x":252,"y":4140}],"label":"Confused: look around, on the right wall","mode":"one-shot","next":"rocking_right","place":"right","row":115,"settleFrames":[],"state":17},"rocking_right":{"anchor":{"x":18,"y":20},"description":"Rocking side to side, dizzy, the Codex way. On the right wall, the props obey gravity.","frameCount":6,"frames":[{"durationMs":115,"h":36,"index":0,"w":36,"x":0,"y":4176},{"durationMs":115,"h":36,"index":1,"w":36,"x":36,"y":4176},{"durationMs":115,"h":36,"index":2,"w":36,"x":72,"y":4176},{"durationMs":115,"h":36,"index":3,"w":36,"x":108,"y":4176},{"durationMs":115,"h":36,"index":4,"w":36,"x":144,"y":4176},{"durationMs":115,"h":36,"index":5,"w":36,"x":180,"y":4176}],"inBetweenEvery":[2,4],"inBetweens":["rocking_blink_right","rocking_look_right"],"label":"Confused, on the right wall","mode":"loop","next":"rocking_right","place":"right","row":116,"settleFrames":[{"durationMs":65,"h":36,"w":36,"x":216,"y":4176},{"durationMs":65,"h":36,"w":36,"x":252,"y":4176}],"state":17,"still":0},"sleep":{"anchor":{"x":18,"y":20},"description":"Still, lidded; Z, Z, Z.","frameCount":8,"frames":[{"durationMs":260,"h":36,"index":0,"w":36,"x":0,"y":1332},{"durationMs":260,"h":36,"index":1,"w":36,"x":36,"y":1332},{"durationMs":260,"h":36,"index":2,"w":36,"x":72,"y":1332},{"durationMs":260,"h":36,"index":3,"w":36,"x":108,"y":1332},{"durationMs":260,"h":36,"index":4,"w":36,"x":144,"y":1332},{"durationMs":260,"h":36,"index":5,"w":36,"x":180,"y":1332},{"durationMs":260,"h":36,"index":6,"w":36,"x":216,"y":1332},{"durationMs":260,"h":36,"index":7,"w":36,"x":252,"y":1332}],"inBetweenEvery":[2,4],"inBetweens":["sleep_stir"],"label":"Sleeping","mode":"loop","next":"sleep","place":"floor","row":37,"settleFrames":[{"durationMs":65,"h":36,"w":36,"x":288,"y":1332},{"durationMs":65,"h":36,"w":36,"x":324,"y":1332}],"state":7,"still":5},"sleep_ceiling":{"anchor":{"x":18,"y":20},"description":"Still, lidded; Z, Z, Z. On the ceiling, the props obey gravity.","frameCount":8,"frames":[{"durationMs":260,"h":36,"index":0,"w":36,"x":0,"y":1368},{"durationMs":260,"h":36,"index":1,"w":36,"x":36,"y":1368},{"durationMs":260,"h":36,"index":2,"w":36,"x":72,"y":1368},{"durationMs":260,"h":36,"index":3,"w":36,"x":108,"y":1368},{"durationMs":260,"h":36,"index":4,"w":36,"x":144,"y":1368},{"durationMs":260,"h":36,"index":5,"w":36,"x":180,"y":1368},{"durationMs":260,"h":36,"index":6,"w":36,"x":216,"y":1368},{"durationMs":260,"h":36,"index":7,"w":36,"x":252,"y":1368}],"inBetweenEvery":[2,4],"inBetweens":["sleep_stir_ceiling"],"label":"Sleeping, on the ceiling","mode":"loop","next":"sleep_ceiling","place":"ceiling","row":38,"settleFrames":[{"durationMs":65,"h":36,"w":36,"x":288,"y":1368},{"durationMs":65,"h":36,"w":36,"x":324,"y":1368}],"state":7,"still":5},"sleep_left":{"anchor":{"x":18,"y":20},"description":"Still, lidded; Z, Z, Z. On the left wall, the props obey gravity.","frameCount":8,"frames":[{"durationMs":260,"h":36,"index":0,"w":36,"x":0,"y":1404},{"durationMs":260,"h":36,"index":1,"w":36,"x":36,"y":1404},{"durationMs":260,"h":36,"index":2,"w":36,"x":72,"y":1404},{"durationMs":260,"h":36,"index":3,"w":36,"x":108,"y":1404},{"durationMs":260,"h":36,"index":4,"w":36,"x":144,"y":1404},{"durationMs":260,"h":36,"index":5,"w":36,"x":180,"y":1404},{"durationMs":260,"h":36,"index":6,"w":36,"x":216,"y":1404},{"durationMs":260,"h":36,"index":7,"w":36,"x":252,"y":1404}],"inBetweenEvery":[2,4],"inBetweens":["sleep_stir_left"],"label":"Sleeping, on the left wall","mode":"loop","next":"sleep_left","place":"left","row":39,"settleFrames":[{"durationMs":65,"h":36,"w":36,"x":288,"y":1404},{"durationMs":65,"h":36,"w":36,"x":324,"y":1404}],"state":7,"still":5},"sleep_right":{"anchor":{"x":18,"y":20},"description":"Still, lidded; Z, Z, Z. On the right wall, the props obey gravity.","frameCount":8,"frames":[{"durationMs":260,"h":36,"index":0,"w":36,"x":0,"y":1440},{"durationMs":260,"h":36,"index":1,"w":36,"x":36,"y":1440},{"durationMs":260,"h":36,"index":2,"w":36,"x":72,"y":1440},{"durationMs":260,"h":36,"index":3,"w":36,"x":108,"y":1440},{"durationMs":260,"h":36,"index":4,"w":36,"x":144,"y":1440},{"durationMs":260,"h":36,"index":5,"w":36,"x":180,"y":1440},{"durationMs":260,"h":36,"index":6,"w":36,"x":216,"y":1440},{"durationMs":260,"h":36,"index":7,"w":36,"x":252,"y":1440}],"inBetweenEvery":[2,4],"inBetweens":["sleep_stir_right"],"label":"Sleeping, on the right wall","mode":"loop","next":"sleep_right","place":"right","row":40,"settleFrames":[{"durationMs":65,"h":36,"w":36,"x":288,"y":1440},{"durationMs":65,"h":36,"w":36,"x":324,"y":1440}],"state":7,"still":5},"sleep_stir":{"anchor":{"x":18,"y":20},"between":"sleep","description":"A breath, half opens his eyes, and drifts off again.","frameCount":8,"frames":[{"durationMs":260,"h":36,"index":0,"w":36,"x":0,"y":1476},{"durationMs":260,"h":36,"index":1,"w":36,"x":36,"y":1476},{"durationMs":260,"h":36,"index":2,"w":36,"x":72,"y":1476},{"durationMs":520,"h":36,"index":3,"w":36,"x":108,"y":1476},{"durationMs":260,"h":36,"index":4,"w":36,"x":144,"y":1476},{"durationMs":260,"h":36,"index":5,"w":36,"x":180,"y":1476},{"durationMs":260,"h":36,"index":6,"w":36,"x":216,"y":1476},{"durationMs":260,"h":36,"index":7,"w":36,"x":252,"y":1476}],"label":"Sleeping: stir","mode":"one-shot","next":"sleep","place":"floor","row":41,"settleFrames":[],"state":7},"sleep_stir_ceiling":{"anchor":{"x":18,"y":20},"between":"sleep_ceiling","description":"A breath, half opens his eyes, and drifts off again. On the ceiling, the props obey gravity.","frameCount":8,"frames":[{"durationMs":260,"h":36,"index":0,"w":36,"x":0,"y":1512},{"durationMs":260,"h":36,"index":1,"w":36,"x":36,"y":1512},{"durationMs":260,"h":36,"index":2,"w":36,"x":72,"y":1512},{"durationMs":520,"h":36,"index":3,"w":36,"x":108,"y":1512},{"durationMs":260,"h":36,"index":4,"w":36,"x":144,"y":1512},{"durationMs":260,"h":36,"index":5,"w":36,"x":180,"y":1512},{"durationMs":260,"h":36,"index":6,"w":36,"x":216,"y":1512},{"durationMs":260,"h":36,"index":7,"w":36,"x":252,"y":1512}],"label":"Sleeping: stir, on the ceiling","mode":"one-shot","next":"sleep_ceiling","place":"ceiling","row":42,"settleFrames":[],"state":7},"sleep_stir_left":{"anchor":{"x":18,"y":20},"between":"sleep_left","description":"A breath, half opens his eyes, and drifts off again. On the left wall, the props obey gravity.","frameCount":8,"frames":[{"durationMs":260,"h":36,"index":0,"w":36,"x":0,"y":1548},{"durationMs":260,"h":36,"index":1,"w":36,"x":36,"y":1548},{"durationMs":260,"h":36,"index":2,"w":36,"x":72,"y":1548},{"durationMs":520,"h":36,"index":3,"w":36,"x":108,"y":1548},{"durationMs":260,"h":36,"index":4,"w":36,"x":144,"y":1548},{"durationMs":260,"h":36,"index":5,"w":36,"x":180,"y":1548},{"durationMs":260,"h":36,"index":6,"w":36,"x":216,"y":1548},{"durationMs":260,"h":36,"index":7,"w":36,"x":252,"y":1548}],"label":"Sleeping: stir, on the left wall","mode":"one-shot","next":"sleep_left","place":"left","row":43,"settleFrames":[],"state":7},"sleep_stir_right":{"anchor":{"x":18,"y":20},"between":"sleep_right","description":"A breath, half opens his eyes, and drifts off again. On the right wall, the props obey gravity.","frameCount":8,"frames":[{"durationMs":260,"h":36,"index":0,"w":36,"x":0,"y":1584},{"durationMs":260,"h":36,"index":1,"w":36,"x":36,"y":1584},{"durationMs":260,"h":36,"index":2,"w":36,"x":72,"y":1584},{"durationMs":520,"h":36,"index":3,"w":36,"x":108,"y":1584},{"durationMs":260,"h":36,"index":4,"w":36,"x":144,"y":1584},{"durationMs":260,"h":36,"index":5,"w":36,"x":180,"y":1584},{"durationMs":260,"h":36,"index":6,"w":36,"x":216,"y":1584},{"durationMs":260,"h":36,"index":7,"w":36,"x":252,"y":1584}],"label":"Sleeping: stir, on the right wall","mode":"one-shot","next":"sleep_right","place":"right","row":44,"settleFrames":[],"state":7},"sparkle":{"anchor":{"x":18,"y":20},"description":"Three sparkles twinkling in turn.","frameCount":6,"frames":[{"durationMs":155,"h":36,"index":0,"w":36,"x":0,"y":2124},{"durationMs":155,"h":36,"index":1,"w":36,"x":36,"y":2124},{"durationMs":155,"h":36,"index":2,"w":36,"x":72,"y":2124},{"durationMs":155,"h":36,"index":3,"w":36,"x":108,"y":2124},{"durationMs":155,"h":36,"index":4,"w":36,"x":144,"y":2124},{"durationMs":155,"h":36,"index":5,"w":36,"x":180,"y":2124}],"inBetweenEvery":[2,4],"inBetweens":["sparkle_blink","sparkle_look"],"label":"Delighted","mode":"loop","next":"sparkle","place":"floor","row":59,"settleFrames":[{"durationMs":65,"h":36,"w":36,"x":216,"y":2124},{"durationMs":65,"h":36,"w":36,"x":252,"y":2124}],"state":10,"still":1},"sparkle_blink":{"anchor":{"x":18,"y":20},"between":"sparkle","description":"A double blink.","frameCount":6,"frames":[{"durationMs":155,"h":36,"index":0,"w":36,"x":0,"y":2160},{"durationMs":90,"h":36,"index":1,"w":36,"x":36,"y":2160},{"durationMs":155,"h":36,"index":2,"w":36,"x":72,"y":2160},{"durationMs":90,"h":36,"index":3,"w":36,"x":108,"y":2160},{"durationMs":155,"h":36,"index":4,"w":36,"x":144,"y":2160},{"durationMs":155,"h":36,"index":5,"w":36,"x":180,"y":2160}],"label":"Delighted: blink twice","mode":"one-shot","next":"sparkle","place":"floor","row":60,"settleFrames":[],"state":10},"sparkle_blink_ceiling":{"anchor":{"x":18,"y":20},"between":"sparkle_ceiling","description":"A double blink. On the ceiling, the props obey gravity.","frameCount":6,"frames":[{"durationMs":155,"h":36,"index":0,"w":36,"x":0,"y":2196},{"durationMs":90,"h":36,"index":1,"w":36,"x":36,"y":2196},{"durationMs":155,"h":36,"index":2,"w":36,"x":72,"y":2196},{"durationMs":90,"h":36,"index":3,"w":36,"x":108,"y":2196},{"durationMs":155,"h":36,"index":4,"w":36,"x":144,"y":2196},{"durationMs":155,"h":36,"index":5,"w":36,"x":180,"y":2196}],"label":"Delighted: blink twice, on the ceiling","mode":"one-shot","next":"sparkle_ceiling","place":"ceiling","row":61,"settleFrames":[],"state":10},"sparkle_blink_left":{"anchor":{"x":18,"y":20},"between":"sparkle_left","description":"A double blink. On the left wall, the props obey gravity.","frameCount":6,"frames":[{"durationMs":155,"h":36,"index":0,"w":36,"x":0,"y":2232},{"durationMs":90,"h":36,"index":1,"w":36,"x":36,"y":2232},{"durationMs":155,"h":36,"index":2,"w":36,"x":72,"y":2232},{"durationMs":90,"h":36,"index":3,"w":36,"x":108,"y":2232},{"durationMs":155,"h":36,"index":4,"w":36,"x":144,"y":2232},{"durationMs":155,"h":36,"index":5,"w":36,"x":180,"y":2232}],"label":"Delighted: blink twice, on the left wall","mode":"one-shot","next":"sparkle_left","place":"left","row":62,"settleFrames":[],"state":10},"sparkle_blink_right":{"anchor":{"x":18,"y":20},"between":"sparkle_right","description":"A double blink. On the right wall, the props obey gravity.","frameCount":6,"frames":[{"durationMs":155,"h":36,"index":0,"w":36,"x":0,"y":2268},{"durationMs":90,"h":36,"index":1,"w":36,"x":36,"y":2268},{"durationMs":155,"h":36,"index":2,"w":36,"x":72,"y":2268},{"durationMs":90,"h":36,"index":3,"w":36,"x":108,"y":2268},{"durationMs":155,"h":36,"index":4,"w":36,"x":144,"y":2268},{"durationMs":155,"h":36,"index":5,"w":36,"x":180,"y":2268}],"label":"Delighted: blink twice, on the right wall","mode":"one-shot","next":"sparkle_right","place":"right","row":63,"settleFrames":[],"state":10},"sparkle_ceiling":{"anchor":{"x":18,"y":20},"description":"Three sparkles twinkling in turn. On the ceiling, the props obey gravity.","frameCount":6,"frames":[{"durationMs":155,"h":36,"index":0,"w":36,"x":0,"y":2304},{"durationMs":155,"h":36,"index":1,"w":36,"x":36,"y":2304},{"durationMs":155,"h":36,"index":2,"w":36,"x":72,"y":2304},{"durationMs":155,"h":36,"index":3,"w":36,"x":108,"y":2304},{"durationMs":155,"h":36,"index":4,"w":36,"x":144,"y":2304},{"durationMs":155,"h":36,"index":5,"w":36,"x":180,"y":2304}],"inBetweenEvery":[2,4],"inBetweens":["sparkle_blink_ceiling","sparkle_look_ceiling"],"label":"Delighted, on the ceiling","mode":"loop","next":"sparkle_ceiling","place":"ceiling","row":64,"settleFrames":[{"durationMs":65,"h":36,"w":36,"x":216,"y":2304},{"durationMs":65,"h":36,"w":36,"x":252,"y":2304}],"state":10,"still":1},"sparkle_left":{"anchor":{"x":18,"y":20},"description":"Three sparkles twinkling in turn. On the left wall, the props obey gravity.","frameCount":6,"frames":[{"durationMs":155,"h":36,"index":0,"w":36,"x":0,"y":2340},{"durationMs":155,"h":36,"index":1,"w":36,"x":36,"y":2340},{"durationMs":155,"h":36,"index":2,"w":36,"x":72,"y":2340},{"durationMs":155,"h":36,"index":3,"w":36,"x":108,"y":2340},{"durationMs":155,"h":36,"index":4,"w":36,"x":144,"y":2340},{"durationMs":155,"h":36,"index":5,"w":36,"x":180,"y":2340}],"inBetweenEvery":[2,4],"inBetweens":["sparkle_blink_left","sparkle_look_left"],"label":"Delighted, on the left wall","mode":"loop","next":"sparkle_left","place":"left","row":65,"settleFrames":[{"durationMs":65,"h":36,"w":36,"x":216,"y":2340},{"durationMs":65,"h":36,"w":36,"x":252,"y":2340}],"state":10,"still":1},"sparkle_look":{"anchor":{"x":18,"y":20},"between":"sparkle","description":"A look left, then right.","frameCount":8,"frames":[{"durationMs":160,"h":36,"index":0,"w":36,"x":0,"y":2376},{"durationMs":160,"h":36,"index":1,"w":36,"x":36,"y":2376},{"durationMs":160,"h":36,"index":2,"w":36,"x":72,"y":2376},{"durationMs":160,"h":36,"index":3,"w":36,"x":108,"y":2376},{"durationMs":160,"h":36,"index":4,"w":36,"x":144,"y":2376},{"durationMs":160,"h":36,"index":5,"w":36,"x":180,"y":2376},{"durationMs":160,"h":36,"index":6,"w":36,"x":216,"y":2376},{"durationMs":160,"h":36,"index":7,"w":36,"x":252,"y":2376}],"label":"Delighted: look around","mode":"one-shot","next":"sparkle","place":"floor","row":66,"settleFrames":[],"state":10},"sparkle_look_ceiling":{"anchor":{"x":18,"y":20},"between":"sparkle_ceiling","description":"A look left, then right. On the ceiling, the props obey gravity.","frameCount":8,"frames":[{"durationMs":160,"h":36,"index":0,"w":36,"x":0,"y":2412},{"durationMs":160,"h":36,"index":1,"w":36,"x":36,"y":2412},{"durationMs":160,"h":36,"index":2,"w":36,"x":72,"y":2412},{"durationMs":160,"h":36,"index":3,"w":36,"x":108,"y":2412},{"durationMs":160,"h":36,"index":4,"w":36,"x":144,"y":2412},{"durationMs":160,"h":36,"index":5,"w":36,"x":180,"y":2412},{"durationMs":160,"h":36,"index":6,"w":36,"x":216,"y":2412},{"durationMs":160,"h":36,"index":7,"w":36,"x":252,"y":2412}],"label":"Delighted: look around, on the ceiling","mode":"one-shot","next":"sparkle_ceiling","place":"ceiling","row":67,"settleFrames":[],"state":10},"sparkle_look_left":{"anchor":{"x":18,"y":20},"between":"sparkle_left","description":"A look left, then right. On the left wall, the props obey gravity.","frameCount":8,"frames":[{"durationMs":160,"h":36,"index":0,"w":36,"x":0,"y":2448},{"durationMs":160,"h":36,"index":1,"w":36,"x":36,"y":2448},{"durationMs":160,"h":36,"index":2,"w":36,"x":72,"y":2448},{"durationMs":160,"h":36,"index":3,"w":36,"x":108,"y":2448},{"durationMs":160,"h":36,"index":4,"w":36,"x":144,"y":2448},{"durationMs":160,"h":36,"index":5,"w":36,"x":180,"y":2448},{"durationMs":160,"h":36,"index":6,"w":36,"x":216,"y":2448},{"durationMs":160,"h":36,"index":7,"w":36,"x":252,"y":2448}],"label":"Delighted: look around, on the left wall","mode":"one-shot","next":"sparkle_left","place":"left","row":68,"settleFrames":[],"state":10},"sparkle_look_right":{"anchor":{"x":18,"y":20},"between":"sparkle_right","description":"A look left, then right. On the right wall, the props obey gravity.","frameCount":8,"frames":[{"durationMs":160,"h":36,"index":0,"w":36,"x":0,"y":2484},{"durationMs":160,"h":36,"index":1,"w":36,"x":36,"y":2484},{"durationMs":160,"h":36,"index":2,"w":36,"x":72,"y":2484},{"durationMs":160,"h":36,"index":3,"w":36,"x":108,"y":2484},{"durationMs":160,"h":36,"index":4,"w":36,"x":144,"y":2484},{"durationMs":160,"h":36,"index":5,"w":36,"x":180,"y":2484},{"durationMs":160,"h":36,"index":6,"w":36,"x":216,"y":2484},{"durationMs":160,"h":36,"index":7,"w":36,"x":252,"y":2484}],"label":"Delighted: look around, on the right wall","mode":"one-shot","next":"sparkle_right","place":"right","row":69,"settleFrames":[],"state":10},"sparkle_right":{"anchor":{"x":18,"y":20},"description":"Three sparkles twinkling in turn. On the right wall, the props obey gravity.","frameCount":6,"frames":[{"durationMs":155,"h":36,"index":0,"w":36,"x":0,"y":2520},{"durationMs":155,"h":36,"index":1,"w":36,"x":36,"y":2520},{"durationMs":155,"h":36,"index":2,"w":36,"x":72,"y":2520},{"durationMs":155,"h":36,"index":3,"w":36,"x":108,"y":2520},{"durationMs":155,"h":36,"index":4,"w":36,"x":144,"y":2520},{"durationMs":155,"h":36,"index":5,"w":36,"x":180,"y":2520}],"inBetweenEvery":[2,4],"inBetweens":["sparkle_blink_right","sparkle_look_right"],"label":"Delighted, on the right wall","mode":"loop","next":"sparkle_right","place":"right","row":70,"settleFrames":[{"durationMs":65,"h":36,"w":36,"x":216,"y":2520},{"durationMs":65,"h":36,"w":36,"x":252,"y":2520}],"state":10,"still":1},"surprised":{"anchor":{"x":18,"y":20},"description":"Crouches, pops up tall, eyes up, ticks; settles.","frameCount":8,"frames":[{"durationMs":120,"h":36,"index":0,"w":36,"x":0,"y":792},{"durationMs":110,"h":36,"index":1,"w":36,"x":36,"y":792},{"durationMs":100,"h":36,"index":2,"w":36,"x":72,"y":792},{"durationMs":150,"h":36,"index":3,"w":36,"x":108,"y":792},{"durationMs":300,"h":36,"index":4,"w":36,"x":144,"y":792},{"durationMs":150,"h":36,"index":5,"w":36,"x":180,"y":792},{"durationMs":120,"h":36,"index":6,"w":36,"x":216,"y":792},{"durationMs":140,"h":36,"index":7,"w":36,"x":252,"y":792}],"label":"Alert","mode":"one-shot","next":"idle","place":"floor","row":22,"settleFrames":[{"durationMs":65,"h":36,"w":36,"x":288,"y":792},{"durationMs":65,"h":36,"w":36,"x":324,"y":792}],"state":4},"tall":{"anchor":{"x":18,"y":20},"description":"From an empty hole, shoots up tall, holds, drops back in; shifty eyes in the dark.","frameCount":16,"frames":[{"durationMs":500,"h":36,"index":0,"w":36,"x":0,"y":3492},{"durationMs":70,"h":36,"index":1,"w":36,"x":36,"y":3492},{"durationMs":70,"h":36,"index":2,"w":36,"x":72,"y":3492},{"durationMs":70,"h":36,"index":3,"w":36,"x":108,"y":3492},{"durationMs":80,"h":36,"index":4,"w":36,"x":144,"y":3492},{"durationMs":110,"h":36,"index":5,"w":36,"x":180,"y":3492},{"durationMs":300,"h":36,"index":6,"w":36,"x":216,"y":3492},{"durationMs":300,"h":36,"index":7,"w":36,"x":252,"y":3492},{"durationMs":90,"h":36,"index":8,"w":36,"x":288,"y":3492},{"durationMs":80,"h":36,"index":9,"w":36,"x":324,"y":3492},{"durationMs":80,"h":36,"index":10,"w":36,"x":360,"y":3492},{"durationMs":400,"h":36,"index":11,"w":36,"x":396,"y":3492},{"durationMs":350,"h":36,"index":12,"w":36,"x":432,"y":3492},{"durationMs":350,"h":36,"index":13,"w":36,"x":468,"y":3492},{"durationMs":250,"h":36,"index":14,"w":36,"x":504,"y":3492},{"durationMs":300,"h":36,"index":15,"w":36,"x":540,"y":3492}],"label":"Startled","mode":"one-shot","next":"tiny_peek","place":"floor","row":97,"settleFrames":[],"state":14},"tiny_peek":{"anchor":{"x":18,"y":20},"description":"Just his eyes in the hole, blinking.","frameCount":7,"frames":[{"durationMs":900,"h":36,"index":0,"w":36,"x":0,"y":3528},{"durationMs":120,"h":36,"index":1,"w":36,"x":36,"y":3528},{"durationMs":700,"h":36,"index":2,"w":36,"x":72,"y":3528},{"durationMs":500,"h":36,"index":3,"w":36,"x":108,"y":3528},{"durationMs":400,"h":36,"index":4,"w":36,"x":144,"y":3528},{"durationMs":120,"h":36,"index":5,"w":36,"x":180,"y":3528},{"durationMs":600,"h":36,"index":6,"w":36,"x":216,"y":3528}],"inBetweenEvery":[2,4],"inBetweens":["tiny_peek_look","tiny_peek_poke"],"label":"Hiding","mode":"loop","next":"tiny_peek","place":"floor","row":98,"settleFrames":[{"durationMs":65,"h":36,"w":36,"x":252,"y":3528},{"durationMs":65,"h":36,"w":36,"x":288,"y":3528}],"state":15,"still":0},"tiny_peek_look":{"anchor":{"x":18,"y":20},"between":"tiny_peek","description":"A look left, then right.","frameCount":8,"frames":[{"durationMs":900,"h":36,"index":0,"w":36,"x":0,"y":3564},{"durationMs":160,"h":36,"index":1,"w":36,"x":36,"y":3564},{"durationMs":700,"h":36,"index":2,"w":36,"x":72,"y":3564},{"durationMs":500,"h":36,"index":3,"w":36,"x":108,"y":3564},{"durationMs":400,"h":36,"index":4,"w":36,"x":144,"y":3564},{"durationMs":160,"h":36,"index":5,"w":36,"x":180,"y":3564},{"durationMs":600,"h":36,"index":6,"w":36,"x":216,"y":3564},{"durationMs":900,"h":36,"index":7,"w":36,"x":252,"y":3564}],"label":"Hiding: look around","mode":"one-shot","next":"tiny_peek","place":"floor","row":99,"settleFrames":[],"state":15},"tiny_peek_poke":{"anchor":{"x":18,"y":20},"between":"tiny_peek","description":"Pokes out a little, looks around, ducks back.","frameCount":8,"frames":[{"durationMs":200,"h":36,"index":0,"w":36,"x":0,"y":3600},{"durationMs":110,"h":36,"index":1,"w":36,"x":36,"y":3600},{"durationMs":300,"h":36,"index":2,"w":36,"x":72,"y":3600},{"durationMs":450,"h":36,"index":3,"w":36,"x":108,"y":3600},{"durationMs":450,"h":36,"index":4,"w":36,"x":144,"y":3600},{"durationMs":120,"h":36,"index":5,"w":36,"x":180,"y":3600},{"durationMs":110,"h":36,"index":6,"w":36,"x":216,"y":3600},{"durationMs":300,"h":36,"index":7,"w":36,"x":252,"y":3600}],"label":"Hiding: poke out","mode":"one-shot","next":"tiny_peek","place":"floor","row":100,"settleFrames":[],"state":15},"upside_down":{"anchor":{"x":18,"y":20},"description":"Hanging from the ceiling, looking left and right.","frameCount":8,"frames":[{"durationMs":400,"h":36,"index":0,"w":36,"x":0,"y":3672},{"durationMs":300,"h":36,"index":1,"w":36,"x":36,"y":3672},{"durationMs":300,"h":36,"index":2,"w":36,"x":72,"y":3672},{"durationMs":200,"h":36,"index":3,"w":36,"x":108,"y":3672},{"durationMs":300,"h":36,"index":4,"w":36,"x":144,"y":3672},{"durationMs":300,"h":36,"index":5,"w":36,"x":180,"y":3672},{"durationMs":200,"h":36,"index":6,"w":36,"x":216,"y":3672},{"durationMs":120,"h":36,"index":7,"w":36,"x":252,"y":3672}],"inBetweenEvery":[2,4],"inBetweens":["upside_down_blink","upside_down_dangle"],"label":"Upside down","mode":"loop","next":"upside_down","place":"ceiling","row":102,"settleFrames":[{"durationMs":65,"h":36,"w":36,"x":288,"y":3672},{"durationMs":65,"h":36,"w":36,"x":324,"y":3672}],"state":16,"still":0},"upside_down_blink":{"anchor":{"x":18,"y":20},"between":"upside_down","description":"A double blink.","frameCount":6,"frames":[{"durationMs":400,"h":36,"index":0,"w":36,"x":0,"y":3708},{"durationMs":90,"h":36,"index":1,"w":36,"x":36,"y":3708},{"durationMs":300,"h":36,"index":2,"w":36,"x":72,"y":3708},{"durationMs":90,"h":36,"index":3,"w":36,"x":108,"y":3708},{"durationMs":300,"h":36,"index":4,"w":36,"x":144,"y":3708},{"durationMs":300,"h":36,"index":5,"w":36,"x":180,"y":3708}],"label":"Upside down: blink twice","mode":"one-shot","next":"upside_down","place":"ceiling","row":103,"settleFrames":[],"state":16},"upside_down_dangle":{"anchor":{"x":18,"y":20},"between":"upside_down","description":"Dangles lower, springs back, settles.","frameCount":8,"frames":[{"durationMs":200,"h":36,"index":0,"w":36,"x":0,"y":3744},{"durationMs":110,"h":36,"index":1,"w":36,"x":36,"y":3744},{"durationMs":260,"h":36,"index":2,"w":36,"x":72,"y":3744},{"durationMs":100,"h":36,"index":3,"w":36,"x":108,"y":3744},{"durationMs":110,"h":36,"index":4,"w":36,"x":144,"y":3744},{"durationMs":160,"h":36,"index":5,"w":36,"x":180,"y":3744},{"durationMs":110,"h":36,"index":6,"w":36,"x":216,"y":3744},{"durationMs":300,"h":36,"index":7,"w":36,"x":252,"y":3744}],"label":"Upside down: dangle","mode":"one-shot","next":"upside_down","place":"ceiling","row":104,"settleFrames":[],"state":16}},"themes":{"ink":{"atlas":"nobody_atlas_ink.png"},"paper":{"atlas":"nobody_atlas.png"}}};
// GENERATED by scripts/build-nobody-captions.py from docs/nobody/lexicon/nobody_captions.json: the Nobody Lexicon
// for the sites, the same pool and rules as the kit's NobodyCaptions.swift. Don't edit by hand.
window.NOBODY_CAPTIONS = {"looks":{"confused":["17"],"love":["09"],"sparkle":["10"],"glasses":["11","24"],"idea":["11","24"],"reading":["11","24"],"detective":["12"],"horns":["13"],"rocking":["20"],"balloon":["20"],"coffee":["18"],"bounce":["08"],"tall":["04"],"upside_down":["16"],"party":["19"],"away":["01"],"empty_portal":["01"],"leave_floor":["01"],"sleep":["07"]},"everyday":["03","01","02","05","06","21","24"],"idleSilence":0.2,"lines":[["NOB-01-001","01","Nobody is Nowhere to be found.",1.6],["NOB-01-002","01","Nobody needed some space.",1.35],["NOB-01-003","01","Nowhere to find Nobody.",1.35],["NOB-01-004","01","All is well with Nobody.",1],["NOB-01-005","01","There's no place like home for Nobody.",1],["NOB-01-006","01","Nobody was Nowhere. Now Here.",1.6],["NOB-01-007","01","Nobody went where Nobody goes.",1.35],["NOB-01-008","01","Nobody left without a trace.",1.6],["NOB-01-009","01","Nobody has gone to Nowhere.",1.15],["NOB-01-010","01","Nobody is out of office and into Nowhere.",1],["NOB-01-011","01","Nobody is taking the scenic route through Nowhere.",1],["NOB-01-012","01","Nobody is away from it all.",0.8],["NOB-01-013","01","Nobody found somewhere called Nowhere.",1.35],["NOB-01-014","01","Nobody stepped out of existence.",1.15],["NOB-01-015","01","Nobody is currently unavailable.",1.15],["NOB-01-016","01","Nobody is between here and Nowhere.",1],["NOB-01-017","01","Nobody has left the building.",1],["NOB-01-018","01","Nobody is off the map.",0.8],["NOB-01-019","01","Nobody is nowhere near here.",1.35],["NOB-01-020","01","Nobody is taking a little nothing time.",1.15],["NOB-01-021","01","Nobody is gone, but not forgotten.",1.15],["NOB-01-022","01","Nobody is elsewhere, technically.",1],["NOB-01-023","01","Nobody is beyond reach.",1],["NOB-01-024","01","Nobody is on the other side of nowhere.",0.8],["NOB-01-025","01","Nobody vanished politely.",1.35],["NOB-01-026","01","Nobody will be right back from Nowhere.",1.15],["NOB-01-027","01","Nobody is on vacation.",1.15],["NOB-01-028","01","Absence makes Nobody's heart grow fonder.",1.6],["NOB-01-029","01","Back soon — Nobody",1.6],["NOB-01-030","01","See you later, said Nobody",0.8],["NOB-01-031","01","Where did Nobody go?",1.35],["NOB-01-032","01","Nobody will be missed.",1.6],["NOB-01-033","01","Nobody was here.",1.6],["NOB-02-001","02","Fancy seeing Nobody here.",1.35],["NOB-02-002","02","Well, hello Nobody.",1.35],["NOB-02-003","02","From Nowhere, Nobody is Now Here.",1.35],["NOB-02-004","02","Nobody was hoping to see you.",1],["NOB-02-005","02","Look who's Nobody.",1],["NOB-02-006","02","Nobody popped in.",0.8],["NOB-02-007","02","Nobody is just looking.",1.35],["NOB-02-008","02","Nobody sees you seeing Nobody.",1.15],["NOB-02-009","02","Nobody is around the corner.",1.15],["NOB-02-010","02","Nobody came out of nowhere.",1],["NOB-02-011","02","Nobody is peeking into existence.",1],["NOB-02-012","02","Nobody has one eye on things.",0.8],["NOB-02-013","02","Nobody is almost here.",1.35],["NOB-02-014","02","Nobody is checking the coast.",1.15],["NOB-02-015","02","Nobody appears interested.",1.15],["NOB-02-016","02","Nobody is keeping an eye out.",1],["NOB-02-017","02","Nobody is only passing through.",1],["NOB-02-018","02","Nobody has entered the chat.",0.8],["NOB-02-019","02","Nobody is quietly present.",1.35],["NOB-02-020","02","Nobody is making an appearance.",1.15],["NOB-02-021","02","Nobody noticed.",1.6],["NOB-02-023","02","Nobody is checking in.",1.6],["NOB-02-024","02","Nobody is really quite happy.",1.6],["NOB-02-025","02","Nobody has Nowhere better to be.",1.6],["NOB-02-026","02","Nobody is comfortable with their non-existence.",1.6],["NOB-02-027","02","Nobody needs you.",1.6],["NOB-03-001","03","Nobody is enough.",1.6],["NOB-03-002","03","Nothing to prove to Nobody.",1.35],["NOB-03-003","03","Just being Nobody.",1.35],["NOB-03-004","03","In the company of Nobody.",1],["NOB-03-005","03","Nobody needs an explanation.",1],["NOB-03-006","03","Nobody is here.",0.8],["NOB-03-007","03","Nobody remains Nobody.",1.35],["NOB-03-008","03","Nobody is taking things as they come.",1.15],["NOB-03-009","03","Nobody is perfectly ordinary.",1.15],["NOB-03-010","03","Nobody is minding their own existence.",1],["NOB-03-011","03","Nobody is neither here nor there.",1],["NOB-03-012","03","Nobody is present and unaccounted for.",0.8],["NOB-04-001","04","You've got Nobody's attention.",1.35],["NOB-04-002","04","Nobody noticed you.",1.35],["NOB-04-003","04","Leave it up to Nobody.",1.35],["NOB-04-004","04","Nobody is all ears.",1],["NOB-04-006","04","Nobody is paying attention.",0.8],["NOB-04-007","04","Nobody is wide awake now.",1.35],["NOB-04-008","04","Nobody heard that.",1.15],["NOB-04-009","04","Nobody is standing by.",1.15],["NOB-04-010","04","Nobody is ready when you are.",1],["NOB-04-011","04","Nobody caught that.",1],["NOB-04-012","04","Nobody has been alerted.",0.8],["NOB-05-001","05","Nobody knows until they try.",1.35],["NOB-05-002","05","A penny for Nobody's thoughts?",1.6],["NOB-05-003","05","Nobody wonders about you.",1.35],["NOB-05-004","05","What would Nobody do?",1],["NOB-05-005","05","Never stop wondering, Nobody.",1],["NOB-05-006","05","Nobody has questions.",0.8],["NOB-05-007","05","Nobody wants to know more.",1.35],["NOB-05-008","05","Nobody is curious by nature.",1.15],["NOB-05-009","05","Nobody wonders what happens next.",1.15],["NOB-05-010","05","Nobody is following the thought.",1],["NOB-05-011","05","Nobody is looking for answers.",1],["NOB-05-012","05","Nobody is thinking out loud.",0.8],["NOB-05-013","05","Nobody has a theory.",1.35],["NOB-05-014","05","Nobody is asking around.",1.15],["NOB-05-015","05","Nobody is considering the possibilities.",1.15],["NOB-05-016","05","Nobody wants the whole story.",1],["NOB-05-017","05","Nobody is intrigued.",1],["NOB-05-018","05","Nobody is wondering why.",0.8],["NOB-05-019","05","Nobody has another question.",1.35],["NOB-05-020","05","Nobody is chasing a hunch.",1.15],["NOB-05-021","05","Nobody is curious about that.",1.15],["NOB-05-022","05","Nobody is connecting the dots.",1],["NOB-05-023","05","Nobody is reading between the lines.",1],["NOB-05-024","05","Nobody is pondering the point.",0.8],["NOB-05-025","05","Nobody would like to know.",1.35],["NOB-05-026","05","Nobody is exploring the idea.",1.15],["NOB-05-027","05","Nobody is keeping an open mind.",1.15],["NOB-05-028","05","Nobody is asking the important questions.",1],["NOB-05-029","05","A question for Nobody?",1.6],["NOB-05-030","05","Nobody is still wondering.",0.8],["NOB-06-001","06","Nobody has Nowhere better to be.",1.6],["NOB-06-002","06","Nobody has got all day.",1.35],["NOB-06-003","06","Nobody is in no hurry.",1.35],["NOB-06-004","06","Nothing doing with Nobody.",1],["NOB-06-005","06","Time flies with Nobody.",1],["NOB-06-006","06","Nobody is waiting for something to happen.",0.8],["NOB-06-007","06","Nobody is professionally unoccupied.",1.35],["NOB-06-008","06","Nobody has plans.",1.6],["NOB-06-009","06","Nobody is watching time stand still.",1.15],["NOB-06-010","06","Nobody is keeping boredom company.",1],["NOB-06-011","06","Nobody could use a diversion.",1],["NOB-06-012","06","Nobody is between adventures.",0.8],["NOB-06-013","06","Nobody is passing the time.",1.35],["NOB-06-014","06","Nobody has seen this part already.",1.15],["NOB-06-015","06","Nobody is fresh out of excitement.",1.15],["NOB-06-016","06","Nobody is making nothing look easy.",1],["NOB-06-017","06","Nobody has exhausted the possibilities.",1],["NOB-06-018","06","Nobody is counting invisible sheep.",0.8],["NOB-06-019","06","Nobody is available for mild amusement.",1.35],["NOB-06-020","06","Nobody is waiting without enthusiasm.",1.15],["NOB-06-021","06","Nobody is underwhelmed.",1.15],["NOB-06-022","06","Nobody is staring into the middle distance.",1],["NOB-06-023","06","Nobody has nowhere else to go.",1],["NOB-06-024","06","Nobody is taking boredom seriously.",0.8],["NOB-06-025","06","Nobody is on pause.",1.35],["NOB-06-026","06","Nobody is open to suggestions.",1.15],["NOB-06-027","06","Having fun with Nobody.",1.15],["NOB-06-028","06","Nobody is waiting for you.",1.6],["NOB-06-029","06","Nobody is making their own fun.",1],["NOB-06-030","06","Nobody has time to spare.",0.8],["NOB-07-001","07","Nobody is awake.",1.35],["NOB-07-002","07","Sweet dreams, Nobody.",1.35],["NOB-07-003","07","Even Nobody needs a break.",1.35],["NOB-07-004","07","Nobody is losing no sleep over it.",1],["NOB-07-005","07","Let Nobody lie.",1],["NOB-07-006","07","Nobody is resting their eyes.",0.8],["NOB-07-007","07","Nobody has gone quiet.",1.35],["NOB-07-008","07","Nobody is dreaming of Nowhere.",1.15],["NOB-07-009","07","Nobody is off duty.",1.15],["NOB-07-010","07","Nobody needs five more minutes.",1],["NOB-07-011","07","Nobody is tucked into nothingness.",1],["NOB-07-012","07","Nobody is recharging.",0.8],["NOB-07-013","07","Nobody is sleeping on it.",1.35],["NOB-07-014","07","Nobody has called it a night.",1.15],["NOB-07-015","07","Nobody is counting sheep anonymously.",1.15],["NOB-07-016","07","Nobody is not taking calls.",1],["NOB-07-017","07","Nobody is deep in thought, probably asleep.",1],["NOB-07-018","07","Nobody is dreaming in black and white.",0.8],["NOB-07-019","07","Nobody is resting peacefully.",1.35],["NOB-07-020","07","Nobody is out like a light.",1.15],["NOB-07-021","07","Nobody is taking a well-earned nothing.",1.15],["NOB-07-022","07","Nobody will wake when Nobody is ready.",1],["NOB-07-023","07","Nobody is practicing stillness.",1],["NOB-07-024","07","Nobody is under the covers.",0.8],["NOB-07-025","07","Nobody is catching up on nowhere.",1.35],["NOB-07-026","07","Nobody has entered sleep mode.",1.15],["NOB-07-027","07","Nobody is taking the night off.",1.15],["NOB-07-028","07","Nobody is in dreamland.",1],["NOB-07-029","07","Nobody is dozing responsibly.",1],["NOB-07-030","07","Nobody says good night.",0.8],["NOB-08-001","08","Nobody can contain themselves!",1.35],["NOB-08-002","08","Look at Nobody go!",1.35],["NOB-08-003","08","Nobody is beside themselves.",1.35],["NOB-08-004","08","Nobody is excited for you.",1],["NOB-08-005","08","The sky is the limit for Nobody.",1],["NOB-08-006","08","Nobody can hardly wait.",0.8],["NOB-08-007","08","Nobody is all fired up.",1.35],["NOB-08-008","08","Nobody has excellent news.",1.15],["NOB-08-009","08","Nobody is bouncing off the void.",1.15],["NOB-08-010","08","Nobody is ready for this.",1],["NOB-08-011","08","Nobody is thrilled to bits.",1],["NOB-08-012","08","Nobody just lit up.",0.8],["NOB-09-001","09","Nobody likes having you around.",1.35],["NOB-09-003","09","Nobody missed you.",1.35],["NOB-09-004","09","Nobody cares about you.",1],["NOB-09-005","09","Nobody holds a candle to you.",1],["NOB-09-006","09","Nobody is fond of you.",0.8],["NOB-09-007","09","Nobody saved you a place.",1.35],["NOB-09-008","09","Nobody is glad you're here.",1.15],["NOB-09-009","09","Nobody has a soft spot for you.",1.15],["NOB-09-010","09","Nobody thinks you matter.",1],["NOB-09-011","09","Nobody is on your side.",1],["NOB-09-012","09","Nobody feels at home with you.",0.8],["NOB-10-001","10","Nobody could be happier.",1.35],["NOB-10-002","10","You've made Nobody's day.",1.35],["NOB-10-003","10","Nobody is smiling on the inside.",1.35],["NOB-10-004","10","Nothing but the best for Nobody.",1],["NOB-10-005","10","Nobody enjoys the little things.",1],["NOB-10-006","10","Nobody is delighted to see you.",0.8],["NOB-10-007","10","Nobody found something to smile about.",1.35],["NOB-10-008","10","Nobody is quietly overjoyed.",1.15],["NOB-10-009","10","Nobody approves wholeheartedly.",1.15],["NOB-10-010","10","Nobody is having a lovely time.",1],["NOB-10-011","10","Nobody is pleased as nothing.",1],["NOB-10-012","10","Nobody is beaming.",0.8],["NOB-11-001","11","Nobody knows everything.",1.35],["NOB-11-002","11","Take Nobody's word for it.",1.35],["NOB-11-003","11","The world according to Nobody.",1.35],["NOB-11-004","11","Nobody knows better.",1],["NOB-11-005","11","Great minds think like Nobody.",1],["NOB-11-006","11","Nobody has been thinking.",0.8],["NOB-11-007","11","Nobody understands the assignment.",1.35],["NOB-11-008","11","Nobody has a point.",1.15],["NOB-11-009","11","Nobody is considering the evidence.",1.15],["NOB-11-010","11","Nobody reads the fine print.",1],["NOB-11-011","11","Nobody has learned something.",1],["NOB-11-012","11","Nobody is full of ideas.",0.8],["NOB-12-001","12","Nobody is on the case.",1.35],["NOB-12-002","12","Nothing gets past Nobody.",1.35],["NOB-12-003","12","Leave it to Nobody.",1.35],["NOB-12-004","12","Nobody is looking into it.",1],["NOB-12-005","12","Elementary, my dear Nobody.",1],["NOB-12-006","12","Nobody is following the clues.",0.8],["NOB-12-007","12","Nobody has questions for the evidence.",1.35],["NOB-12-008","12","Nobody is getting to the bottom of it.",1.15],["NOB-12-009","12","Nobody suspects something.",1.15],["NOB-12-010","12","Nobody is searching for the truth.",1],["NOB-12-011","12","Nobody is examining the situation.",1],["NOB-12-012","12","Nobody has a lead.",0.8],["NOB-13-001","13","Nobody did it.",1.6],["NOB-13-002","13","Nobody has their reasons.",1.35],["NOB-13-003","13","Nothing to do with Nobody.",1.35],["NOB-13-004","13","Nobody is innocent.",1],["NOB-13-005","13","Nobody is asking no questions.",1],["NOB-13-006","13","Nobody knows more than they are saying.",0.8],["NOB-13-007","13","Nobody is up to something.",1.35],["NOB-13-008","13","Nobody left no fingerprints.",1.15],["NOB-13-009","13","Nobody has an alibi.",1.15],["NOB-13-010","13","Nobody is trying not to laugh.",1],["NOB-13-011","13","Nobody would never.",1],["NOB-13-012","13","Nobody regrets nothing.",0.8],["NOB-16-001","16","Nobody stands corrected.",1.35],["NOB-16-002","16","What's up, Nobody?",1.35],["NOB-16-003","16","Do not look down on Nobody.",1.35],["NOB-16-004","16","Nobody sees things differently.",1],["NOB-16-005","16","Head over heels for Nobody.",1],["NOB-16-006","16","Nobody turned the world around.",0.8],["NOB-16-007","16","Nobody is taking a different angle.",1.35],["NOB-16-008","16","Nobody has flipped the script.",1.15],["NOB-16-009","16","Nobody is right-side wrong.",1.15],["NOB-16-010","16","Nobody is looking up from down here.",1],["NOB-16-011","16","Nobody has a new perspective.",1],["NOB-16-012","16","Nobody is hanging in there.",0.8],["NOB-17-001","17","Nobody understands.",1.35],["NOB-17-002","17","Beats Nobody.",1.35],["NOB-17-003","17","Nobody has got it figured out.",1.35],["NOB-17-004","17","Your guess is as good as Nobody's.",1],["NOB-17-005","17","Nobody makes perfect sense.",1],["NOB-17-006","17","Nobody is missing something.",0.8],["NOB-17-007","17","Nobody has questions about the questions.",1.35],["NOB-17-008","17","Nobody is not following.",1.15],["NOB-17-009","17","Nobody lost the plot.",1.15],["NOB-17-010","17","Nobody is thinking in circles.",1],["NOB-17-011","17","Nobody could use a clue.",1],["NOB-17-012","17","Nobody is puzzled.",0.8],["NOB-18-001","18","Nobody's business.",1.6],["NOB-18-002","18","Coffee with Nobody.",1.35],["NOB-18-003","18","Nobody functions without coffee.",1.35],["NOB-18-004","18","Nobody deserves a break.",1],["NOB-18-005","18","Nobody's cup of tea.",1],["NOB-18-006","18","Nobody is brewing something.",0.8],["NOB-18-007","18","Nobody takes it black.",1.35],["NOB-18-008","18","Nobody is on a coffee break.",1.15],["NOB-18-009","18","Nobody needs a refill.",1.15],["NOB-18-010","18","Nobody is powered by nothing and coffee.",1],["NOB-18-011","18","Nobody is taking five.",1],["NOB-18-012","18","Nobody has grounds for optimism.",0.8],["NOB-19-001","19","One for all, all for Nobody!",1.35],["NOB-19-002","19","Here's to Nobody!",1.6],["NOB-19-003","19","Nobody is proud of you.",1.35],["NOB-19-004","19","Nobody deserves this more.",1],["NOB-19-005","19","Three cheers for Nobody!",1],["NOB-19-006","19","Nobody came to celebrate.",0.8],["NOB-19-007","19","Nobody is raising a glass.",1.35],["NOB-19-008","19","Nobody brought the confetti.",1.15],["NOB-19-009","19","Nobody calls this a win.",1.15],["NOB-19-010","19","Nobody is making a moment of it.",1],["NOB-19-011","19","Nobody is cheering you on.",1],["NOB-19-012","19","Nobody has something to celebrate.",0.8],["NOB-20-001","20","Nobody takes fun seriously.",1.35],["NOB-20-002","20","Nobody is too old for this.",1.35],["NOB-20-003","20","Nobody is up to something.",1.35],["NOB-20-004","20","A little nonsense with Nobody.",1],["NOB-20-005","20","Nobody is having more fun than you.",1],["NOB-20-006","20","Nobody wants to play.",0.8],["NOB-20-007","20","Nobody is fooling around.",1.35],["NOB-20-008","20","Nobody found the fun in nothing.",1.15],["NOB-20-009","20","Nobody is being delightfully unhelpful.",1.15],["NOB-20-010","20","Nobody is not done yet.",1],["NOB-20-011","20","Nobody has a playful streak.",1],["NOB-20-012","20","Nobody is making mischief look charming.",0.8],["NOB-21-001","21","Nobody believes in you.",1.35],["NOB-21-002","21","Nobody says you can do this.",1.35],["NOB-21-003","21","Nobody is cheering for you.",1.35],["NOB-21-004","21","Nobody thinks you are ready.",1],["NOB-21-005","21","Nobody is in your corner.",1],["NOB-21-006","21","Nobody sees what you can become.",0.8],["NOB-21-007","21","Nobody says keep going.",1.35],["NOB-21-008","21","Nobody has faith in you.",1.15],["NOB-21-009","21","Nobody knows you have got this.",1.15],["NOB-21-010","21","Nobody is rooting for you.",1],["NOB-21-011","21","Nobody says one more try.",1],["NOB-21-012","21","Nobody is proud of your progress.",0.8],["NOB-24-001","24","Nobody knows nothing lasts forever.",1.35],["NOB-24-002","24","Nobody thinks being is enough.",1.35],["NOB-24-003","24","Nobody wonders who named nothing.",1.35],["NOB-24-004","24","Nobody says the middle is still a place.",1],["NOB-24-005","24","Nobody knows meaning takes its time.",1],["NOB-24-006","24","Nobody is thinking about existence again.",0.8],["NOB-24-007","24","Nobody says uncertainty leaves room.",1.35],["NOB-24-008","24","Nobody wonders whether Nowhere is somewhere.",1.15],["NOB-24-009","24","Nobody knows every answer opens a question.",1.15],["NOB-24-010","24","Nobody thinks silence has something to say.",1],["NOB-24-011","24","Nobody says perspective changes the view.",1],["NOB-24-012","24","Nobody remains open to interpretation.",0.8]]};
// What Nobody says, on the sites (the designer, 2026-12-09: "the nobody lexicon … as a tooltip that changes with each triple
// click and functions the same way as it does in Nowhere"). The Nobody Lexicon (captions.js, built from the same
// lexicon and the same table of looks as the kit's NobodyCaptions.swift) in a small square-cornered tooltip beside him.
//
// The same rules as Nowhere's console footer (NobodyCaptionLine): a line is picked each time his look changes (a
// triple-click, a reaction, sleep, the party, down his hole), from the moods that fit that look, weighted by rank,
// never the line that mood said last, nor one of the last three if there's a choice; idle, one time in five, he says
// nothing at all. The tooltip shows while you rest the pointer on him or he has keyboard focus, and for a few seconds
// after a tap (touch has no hover). Esc hides it. Nothing is stored or sent.
//
//   const says = NobodySays.make(el, isDark)   el: what you point at; isDark(): he's drawn for an ink ground
//   says.look('confused')                      his look changed: a new line (the same look again: no change)
//   says.poke()                                show it for a few seconds (a tap)
(() => {
  const L = window.NOBODY_CAPTIONS;
  if (!L || window.NobodySays) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const lastByMood = {}, recent = [];
  const moodsFor = (look) => L.looks[look] || L.everyday;
  // NobodyCaptions.pick, line for line.
  function pick(moods, silence) {
    if (silence > 0 && Math.random() < silence) return null;
    let pool = L.lines.filter((c) => moods.includes(c[1]));
    const last = new Set(moods.map((m) => lastByMood[m]).filter(Boolean));
    const fresh = pool.filter((c) => !last.has(c[0]));
    if (fresh.length) pool = fresh;
    const unheard = pool.filter((c) => !recent.includes(c[0]));
    if (unheard.length >= 2) pool = unheard;
    if (!pool.length) return null;
    let cursor = Math.random() * pool.reduce((s, c) => s + c[3], 0), chosen = pool[pool.length - 1];
    for (const c of pool) { cursor -= c[3]; if (cursor <= 0) { chosen = c; break; } }
    lastByMood[chosen[1]] = chosen[0];
    recent.push(chosen[0]); if (recent.length > 3) recent.splice(0, recent.length - 3);
    return chosen[2];
  }

  const css = `
.nobody-says{position:fixed;left:0;top:0;z-index:7;box-sizing:border-box;max-width:min(16rem,calc(100vw - 32px));padding:.45rem .65rem;
  font:600 .8125rem/1.3 Archivo,system-ui,-apple-system,sans-serif;letter-spacing:0;text-wrap:balance;
  background:#161614;color:#f5f3eb;border:2px solid #161614;pointer-events:none;opacity:0;transition:opacity .25s}
.nobody-says.dark{background:#f5f3eb;color:#161614;border-color:#f5f3eb}
.nobody-says.on{opacity:1}
@media (prefers-reduced-motion:reduce){.nobody-says{transition:none}}
`;
  let styled = false;

  function make(el, isDark) {
    if (!styled) { const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st); styled = true; }
    const tip = document.createElement('div');
    tip.className = 'nobody-says'; tip.setAttribute('aria-hidden', 'true');
    document.body.appendChild(tip);
    let look = null, line = null, hover = false, focus = false, until = 0, raf = 0, pokeT = 0;

    const wanted = () => !!line && (hover || focus || performance.now() < until) && el.getClientRects().length > 0;
    function place() {
      const r = el.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight, gap = 8, vw = document.documentElement.clientWidth;
      let x = r.left + r.width / 2 - w / 2, y = r.top - h - gap;
      if (y < 8) y = r.bottom + gap;                                    // no room above him: below
      x = Math.max(16, Math.min(x, vw - 16 - w));
      tip.style.transform = `translate(${Math.round(x)}px,${Math.round(y)}px)`;
    }
    // While it shows it follows him (he scrolls with his section); when it shouldn't, it fades and stops.
    function update() {
      cancelAnimationFrame(raf);
      if (!wanted()) { tip.classList.remove('on'); return; }
      tip.classList.toggle('dark', !!(isDark && isDark()));
      place(); tip.classList.add('on');
      const loop = () => { if (!wanted()) { tip.classList.remove('on'); return; } place(); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
    }
    function setLine(text) {
      if (text === line) return;
      const showing = tip.classList.contains('on');
      line = text;
      if (!line) { update(); return; }
      if (showing && !still.matches) {                                  // a new line fades through
        tip.classList.remove('on');
        setTimeout(() => { tip.textContent = line || ''; update(); }, 180);
      } else { tip.textContent = line; update(); }
    }

    el.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { hover = true; update(); } });
    el.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') { hover = false; update(); } });
    el.addEventListener('focus', () => { focus = true; update(); });
    el.addEventListener('blur', () => { focus = false; update(); });
    addEventListener('keydown', (e) => { if (e.key === 'Escape') { hover = focus = false; until = 0; update(); } });
    el.addEventListener('pointerup', (e) => { if (e.pointerType !== 'mouse') api.poke(); });   // touch: a tap shows it

    const api = {
      look(next) {
        if (next === look) return;
        look = next;
        setLine(pick(moodsFor(next), next === 'idle' ? L.idleSilence : 0));
      },
      poke(ms = 4000) {
        until = performance.now() + ms; update();
        clearTimeout(pokeT); pokeT = setTimeout(update, ms + 20);
      },
      get line() { return line; },
    };
    return api;
  }
  window.NobodySays = { make, pick: (look) => pick(moodsFor(look), 0) };
})();
(() => {
  const me = document.currentScript;
  const base = me && me.src ? new URL('.', me.src).href : '/';
  const MEET = 'https://meaningless.industries/nobody/';
  const here = location.hostname === 'meaningless.industries' && location.pathname.replace(/\/+$/, '') === '/nobody';
  const body = document.body;
  const quiet = /(^|\/)(terms|privacy|legal)(\/|$)/.test(location.pathname);
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const off = body && body.dataset.nobodyFooter === 'off';
  const sections = document.querySelectorAll('main > section, [data-nobody-section]').length > 0;
  window.NOBODY_MODE = off ? 'none' : (quiet || still || !sections) ? 'footer' : 'tunnel';
  window.NOBODY_CONFIG = Object.assign({ atlasBase: base, meet: here ? null : MEET }, window.NOBODY_CONFIG || {});
})();
// Nobody, Chief Nothing Officer (Connor, 2026-12-08). He lives at the bottom right of every
// Meaningless page, in the footer, so he never covers anything, and he does nothing for long
// stretches. A triple-click sends him into Nowhere and back. The third time, he takes you with him:
// to https://meaningless.industries/nobody/, which nothing links to.
//
// The still footer Nobody (since 2026-12-09, the tunnelling one runs on pages with sections; see
// scripts/build-nobody-site.py for which runs where): the 8-bit master's 03 Neutral, from the Nobody kit (Nothing ›
// Nobody, kit.json), drawn as crisp squares in the page's own ink, so he turns white on a dark page.
// Nothing is stored or sent: no cookies, no storage, no requests. Your nothing is yours.
//
// What he says: the Nobody Lexicon in a tooltip (says.js), as in Nowhere: a line while he's up ("idle"), a Nowhere
// line while he's down his hole ("away"), a new one each triple-click.
//
// Any element with [data-nobody] gets drawn (the meet page uses one as its period). Pages that
// don't want him in the footer: <body data-nobody-footer="off">.
(() => {
  const ROWS = [
    '...........####..........',
    '.........########........',
    '.......###########.......',
    '......#############......',
    '......####oo##oo###......',
    '..+++#####oo##oo###+++...',
    '.++++#####oo##oo####++++.',
    '++#####################++',
    '+++###################+++',
    '..+++++###########++++...',
    '......+++++++++++++......',
  ];
  const W = ROWS[0].length, H = ROWS.length;
  const MEET = 'https://meaningless.industries/nobody/';
  const here = location.hostname === 'meaningless.industries' && location.pathname.replace(/\/+$/, '') === '/nobody';
  const still = matchMedia('(prefers-reduced-motion: reduce)');

  const css = `
.nobody-home{display:flex;justify-content:flex-end;margin:1.25rem 0 0}
.nobody{--nobody-ink:currentColor;--nobody-eyes:var(--paper,#f5f3eb);all:unset;display:inline-block;cursor:default;line-height:0;-webkit-tap-highlight-color:transparent}
.nobody:focus-visible{outline:2px solid currentColor;outline-offset:6px}
.nobody svg{display:block;width:100%;height:auto;overflow:visible;shape-rendering:crispEdges}
.nobody .body{transition:transform .42s cubic-bezier(.5,0,.75,0)}
.nobody.diving .body{transform:translateY(${H}px)}
.nobody.rising .body{transition:transform .5s cubic-bezier(.2,1.4,.4,1)}
.nobody-home .nobody{width:3.6rem}
@media (min-width:48rem){footer.site{position:relative}.nobody-home{position:absolute;right:0;bottom:2.4rem;margin:0}}
@media (prefers-reduced-motion:reduce){.nobody .body{transition:opacity .2s}.nobody.diving .body{transform:none;opacity:0}}
`;

  function svg() {
    const cells = (ch) => {
      let d = '';
      ROWS.forEach((row, y) => { for (let x = 0; x < W; x++) if (row[x] === ch) d += `M${x} ${y}h1v1h-1z`; });
      return d;
    };
    const id = 'nobody-clip-' + Math.random().toString(36).slice(2, 8);
    // Body under the rim, clipped at the bottom row: diving, he slips down into Nowhere.
    return `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true" focusable="false">
<defs><clipPath id="${id}"><rect x="0" y="-${H}" width="${W}" height="${H * 2}"/></clipPath></defs>
<g clip-path="url(#${id})"><g class="body"><path d="${cells('#')}" fill="var(--nobody-ink)"/><path d="${cells('o')}" fill="var(--nobody-eyes)"/></g></g>
<path d="${cells('+')}" fill="var(--nobody-ink)" opacity=".62"/></svg>`;
  }

  let dives = 0;
  function make(el) {
    el.classList.add('nobody');
    if (el.tagName !== 'BUTTON') { el.setAttribute('role', 'button'); el.tabIndex = 0; }
    el.setAttribute('aria-label', el.getAttribute('aria-label') || 'Nobody');
    el.innerHTML = svg();
    // Dark ground: his ink (currentColor) is light.
    const dark = () => { const m = getComputedStyle(el).color.match(/\d+/g); return !!m && (+m[0] * 299 + +m[1] * 587 + +m[2] * 114) / 1000 > 140; };
    const says = window.NobodySays ? window.NobodySays.make(el, dark) : null;
    if (says) says.look('idle');
    let taps = [], busy = false;
    const activate = () => {
      const now = performance.now();
      taps = taps.filter((t) => now - t < 650).concat(now);
      if (taps.length < 3 || busy) return;
      taps = [];
      busy = true;
      dives += 1;
      el.classList.remove('rising');
      el.classList.add('diving');
      if (says) says.look('away');
      const gone = still.matches ? 220 : 430;
      setTimeout(() => {
        if (dives >= 3 && !here) { location.href = MEET; return; }
        if (dives >= 3) dives = 0;
        setTimeout(() => {
          el.classList.add('rising');
          el.classList.remove('diving');
          if (says) says.look('idle');
          setTimeout(() => { el.classList.remove('rising'); busy = false; }, 520);
        }, 650);
      }, gone);
    };
    el.addEventListener('click', activate);
    el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activate(); } });
  }

  function init() {
    const style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);
    document.querySelectorAll('[data-nobody]').forEach(make);
    const footer = document.querySelector('footer.site');
    if (window.NOBODY_MODE === 'footer' && footer) {   // the tunnelling Nobody, when he runs, is the page's one
      const home = document.createElement('div');
      home.className = 'nobody-home';
      const b = document.createElement('button');
      b.type = 'button';
      home.appendChild(b);
      footer.appendChild(home);
      make(b);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

if (window.NOBODY_MODE === 'tunnel') (() => {
  'use strict';
  const A = window.NOBODY_ATLAS;
  if (!A || !A.states) return;
  const C = Object.assign({
    sections: 'main > section, [data-nobody-section]',
    atlasBase: 'atlas/',
    scale: 0,                       // CSS px per art pixel; 0 = 4 from 1024 px, 3 from 640, else 2
    dwellMs: 600,                   // a section must hold your attention this long…
    quietMs: 260,                   // …with no scrolling for this long (Connor: out again in 1–2 s)
    tunnelMs: 200,                  // the least time underground before he sets off (after the dwell above)
    tunnelJitterMs: 150,
    trail: true,                    // his path underground: a faint circle from the old hole to the new one
    loopChance: 0.4,                // of a loop on the way
    ping: true,                     // words his shadow runs into give a little hop (Connor)
    bonkChance: 0.3,                // ...and the first bump of a trip leaves him dizzy 30% of the time: up next with his X eyes (Connor)
    flipPauseMs: 750,               // the empty hole, before he comes out the other side
    flipEveryMs: [22000, 45000],
    partyChance: 1 / 6,             // of a triple-click
    partyMs: 60000,                 // the swap holds a minute (Connor), or until you triple-click him again
    wallChance: 0.35,               // of a quarter's spot being on its side wall (Connor: "the sideways versions as well")
    spill: true,                    // coffee on the ceiling or a wall spills, and the drops fall down the page
    edgePull: 4,                    // how strongly he keeps to the section's outer edges (0: anywhere in the quarter)
    sleepAfterMs: 18000,            // nothing moving on the page this long: he falls asleep…
    goneAfterMs: 30000,             // …and this long: he dives and stays gone until you move (Connor)
    lingerMs: 300,                  // the empty hole stays open this long after he dives…
    peekChance: 1 / 5,              // …and sometimes his eyes watch you from it first
    peekMs: 1100,
    react: true,                    // to text you select, a link you rest on, the end of the page
    linkRestMs: 1200,
    meet: null,                     // a URL: the third triple-click takes you there (the live site's egg)
    debug: /[?&]nobody-debug\b/.test(location.search),
  }, window.NOBODY_CONFIG || {});

  const DARK = A.themes.ink ? 'ink' : 'night';           // his drawing on a dark section: paper on ink
  const S = 36;
  // Where he can be: standing on a floor, hanging from a ceiling, or out of a wall (sticking out to the right
  // from the left wall, to the left from the right one). The atlas holds floor scenes, and the canvas turns
  // them exactly as the kit's PixelSet.turn does: the ceiling is the floor flipped, the left wall a quarter turn
  // clockwise, the right wall anticlockwise. The kit also has versions made for a place (`party_ceiling`,
  // `sleep_left`, …: their props obey gravity there), drawn as they are. Per place, in art pixels: the hole's
  // centre, where he and the hole are drawn, the click area, the turn, and the other side of the hole.
  const GEO = {
    floor:   { hx: 18,   hy: 19.5, art: [4, 2, 32, 23],  hit: [10, 6, 26, 22],  turn: [1, 0, 0, 1, 0, 0],   other: 'ceiling', shift: [0, 3] },
    ceiling: { hx: 18,   hy: 16.5, art: [4, 13, 32, 34], hit: [10, 14, 26, 30], turn: [1, 0, 0, -1, 0, 36], other: 'floor',   shift: [0, -3] },
    left:    { hx: 16.5, hy: 18,   art: [13, 4, 34, 32], hit: [14, 10, 30, 26], turn: [0, 1, -1, 0, 36, 0], other: 'right',   shift: [-3, 0] },
    right:   { hx: 19.5, hy: 18,   art: [2, 4, 23, 32],  hit: [6, 10, 22, 26],  turn: [0, -1, 1, 0, 0, 36], other: 'left',    shift: [3, 0] },
  };
  // The animations that have a version per place (their props: confetti, Z's, the balloon, the mug, …).
  const PLACED = new Set(['confused', 'love', 'sparkle', 'rocking', 'party', 'sleep', 'balloon', 'coffee', 'idea']);
  for (const st of Object.values(A.states)) for (const f of st.frames.concat(st.settleFrames || [])) f.place = st.place || 'floor';
  const states = A.states;
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const now = () => performance.now();
  const rand = (a, b) => a + Math.random() * (b - a);
  // The states he can come out in. Party is only ever a triple-click's.
  const POOL = { idle: 5, confused: 2, love: 1, sparkle: 1, glasses: 1, detective: 1, horns: 1, rocking: 1,
                 coffee: 1, balloon: 1, bounce: 1, tiny_peek: 1, nowhere_watching: 1, idea: 1 };
  const IN_HOLE = new Set(['tiny_peek', 'nowhere_watching']);   // he stays in the hole for these
  const AVOID = 'h1,h2,h3,h4,h5,h6,p,li,a,button,img,svg,figure,blockquote,pre,table,input,textarea,select,label,form,.mark,.sq,.nobody-avoid,[data-nobody-avoid]';   // .mark, .sq: the brand square and the app squares (2026-12-09)

  // MARK: the sprite
  const css = `
.nobody-t{position:absolute;z-index:5;pointer-events:none;user-select:none}
.nobody-t[hidden]{display:none}
.nobody-t canvas{display:block;width:100%;height:100%;image-rendering:pixelated;image-rendering:crisp-edges}
.nobody-t .hit{position:absolute;pointer-events:auto;cursor:default;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.nobody-trail{position:fixed;left:0;top:0;pointer-events:none;z-index:4}
.nobody-ping{display:inline-block;animation:nobody-ping .34s steps(4,end)}
@keyframes nobody-ping{0%{transform:translateY(0)}30%{transform:translateY(-.2em)}65%{transform:translateY(.04em)}100%{transform:translateY(0)}}
.nobody-quads{position:absolute;pointer-events:none;z-index:4}
.nobody-quads i{position:absolute;outline:1px dashed rgba(122,31,209,.55);outline-offset:-1px}
`;
  const box = document.createElement('div');
  box.className = 'nobody-t'; box.hidden = true; box.setAttribute('aria-hidden', 'true');
  const cv = document.createElement('canvas'); cv.width = S; cv.height = S;
  const hit = document.createElement('div'); hit.className = 'hit';
  box.append(cv, hit);
  const ctx = cv.getContext('2d');
  const img = {};
  for (const t of Object.keys(A.themes)) { img[t] = new Image(); img[t].src = C.atlasBase + A.themes[t].atlas; }

  let theme = 'paper', timer = 0, later = 0, cur = null;
  const scale = () => C.scale || (innerWidth >= 1024 ? 4 : innerWidth >= 640 ? 3 : 2);
  function draw(f) {
    ctx.imageSmoothingEnabled = false;
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, S, S);
    if (f.place !== place) ctx.setTransform(...GEO[place].turn);      // a floor scene, turned to where he is
    ctx.drawImage(img[theme], f.x, f.y, f.w, f.h, 0, 0, S, S);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
  }
  // The version of `key` made for where he is, if there is one.
  const placed = (key) => (place !== 'floor' && PLACED.has(key) && states[`${key}_${place}`] ? `${key}_${place}` : key);
  function stop() { clearTimeout(timer); timer = 0; }
  // Frames in order, then `done`. With Reduce Motion: the last frame only.
  function run(frames, done) {
    stop();
    if (still.matches || !frames.length) { if (frames.length) draw(frames[frames.length - 1]); timer = setTimeout(done, 0); return; }
    let i = 0;
    const step = () => {
      if (i >= frames.length) { done(); return; }
      const f = frames[i++]; draw(f); timer = setTimeout(step, f.durationMs);
    };
    step();
  }
  const every = (st) => { const [a, b] = st.inBetweenEvery || [2, 4]; return a + Math.floor(Math.random() * (b - a + 1)); };
  // A state: a loop plays forever, an in-between dropped in every few loops; a one-shot plays once and
  // hands on (`then`, or its own `next`).
  function play(key, then) {
    const k = placed(key), st = states[k]; if (!st) return;
    cur = key;
    if (st.mode === 'loop' || st.mode === 'static') {
      if (still.matches) { stop(); draw(st.frames[st.still || 0]); return; }   // Reduce Motion: the kit's chosen still
      let loops = 0, due = every(st);
      const again = () => run(st.frames, () => {
        if (st.inBetweens && st.inBetweens.length && ++loops >= due) {
          loops = 0; due = every(st);
          run(states[st.inBetweens[Math.floor(Math.random() * st.inBetweens.length)]].frames, again);
        } else again();
      });
      again();
    } else {
      run(st.frames, () => (then ? then() : st.next && st.next !== k && play(st.next)));
    }
  }
  // From what he's doing into `key`: he sinks a little (the settle), and rises into it.
  function become(key, then) {
    const from = states[placed(cur)], to = states[placed(key)];
    const down = (from && from.settleFrames) || [], up = ((to && to.settleFrames) || []).slice().reverse();
    run(down.concat(up), () => play(key, then));
  }
  function pick(not) {
    const keys = Object.keys(POOL).filter((k) => k !== not && states[k]);
    let n = Math.random() * keys.reduce((s, k) => s + POOL[k], 0);
    for (const k of keys) { n -= POOL[k]; if (n <= 0) return k; }
    return 'idle';
  }

  // MARK: where he is
  let status = 'away', home = null, lastHome = null, homeDark = false, place = 'floor', mood = 'idle', endSeen = false;
  let awaySince = -1e9, tunnelFor = C.tunnelMs, nextFlip = 0, held = false, party = false, partyT = 0, going = null, resting = false, diving = false;
  const lastQuad = new WeakMap();
  const read = new WeakSet(), greeted = new WeakSet();   // this page view only; nothing is stored

  function isDark(el) {
    for (let e = el; e && e.nodeType === 1; e = e.parentElement) {
      const m = getComputedStyle(e).backgroundColor.match(/[\d.]+/g);
      if (m && (m.length < 4 || +m[3] > 0)) return (0.2126 * m[0] + 0.7152 * m[1] + 0.0722 * m[2]) / 255 < 0.4;
    }
    return false;
  }
  function hold(el) { if (getComputedStyle(el).position === 'static') el.style.position = 'relative'; }
  function setPlace(p) {
    place = p;
    const s = scale(), [x0, y0, x1, y1] = GEO[p].hit;
    Object.assign(hit.style, { left: x0 * s + 'px', top: y0 * s + 'px', width: (x1 - x0) * s + 'px', height: (y1 - y0) * s + 'px' });
  }
  // The hole's centre at (hx, hy) in el's own coordinates, with him at place `p`.
  function putHole(el, hx, hy, p) {
    const s = scale();
    hold(el); el.appendChild(box); setPlace(p);
    Object.assign(box.style, { width: S * s + 'px', height: S * s + 'px', left: Math.round(hx - GEO[p].hx * s) + 'px', top: Math.round(hy - GEO[p].hy * s) + 'px' });
  }
  // A random quarter of the part of `sec` on screen (not the one he used last time there), and the spot
  // in it that covers the least text and isn't under anything that floats over the page: the hole's
  // centre in sec's own px, where he is (the floor below, the ceiling above, or now and then the quarter's
  // side wall), and the quarter.
  function placeIn(sec) {
    const s = scale(), size = S * s, r = sec.getBoundingClientRect();
    const top = Math.max(0, -r.top), bot = Math.min(r.height, innerHeight - r.top), midX = r.width / 2, midY = (top + bot) / 2;
    // A random quarter first, the others after it, in case something floating covers the first one.
    const choices = ['tl', 'tr', 'bl', 'br'].filter((k) => k !== lastQuad.get(sec)).sort(() => Math.random() - 0.5);
    const pad = Math.max(8, 2 * s);
    const span = (a, b) => (b - size - pad >= a + pad ? rand(a + pad, b - size - pad) : (a + b - size) / 2);
    const rel = (e, weight) => { const b = e.getBoundingClientRect(); return { x: b.left - r.left, y: b.top - r.top, w: b.width, h: b.height, weight }; };
    // Fixed and sticky things (a header, a cookie bar, a chat window) would hide him: they count ten times over.
    const floaters = [...document.body.children, ...document.querySelectorAll('[data-nobody-avoid]')].filter((e) => {
      if (e === box || e.contains(box) || /(^|\s)nobody-/.test(e.className)) return false;   // his own layers (the trail canvas)
      const fb = e.getBoundingClientRect(); if (fb.width * fb.height > innerWidth * innerHeight * 0.5) return false;   // a see-through overlay
      const cs = getComputedStyle(e); return (cs.position === 'fixed' || cs.position === 'sticky') && cs.display !== 'none' && cs.visibility !== 'hidden';
    });
    const avoid = [...sec.querySelectorAll(AVOID)].filter((e) => !box.contains(e) && !e.closest('.nobody-quads')).map((e) => rel(e, 1))
      .concat(texts(sec, r), painted(sec, r), floaters.map((e) => rel(e, 10)));
    // Out toward the section's edges (Connor: "less central … closer to the outer edges"): every px between
    // him and his quarter's outer side, and its outer top or bottom, counts against a spot, so he settles in
    // toward the corner unless that would cover text. (This replaced a pull toward the text you're reading.)
    const edge = (art, q, top, bot) => {
      const ex = q[1] === 'l' ? art.x : r.width - art.x - art.w, ey = q[0] === 't' ? art.y - top : bot - art.y - art.h;
      return (Math.max(0, ex) + Math.max(0, ey)) * C.edgePull * s;
    };
    // He never comes up over text or anything else on the page (Connor, 2026-12-09: "avoid it completely"): only
    // a spot that touches nothing counts, the nearest the edges of those wins. None on screen in this section: null,
    // and he stays down until there is one.
    let best = null;
    const last = lastQuad.get(sec); if (last) choices.push(last);
    for (const q of choices) {
      const pl = Math.random() < C.wallChance ? (q[1] === 'l' ? 'left' : 'right') : q[0] === 't' ? 'ceiling' : 'floor';
      const [a0, b0, a1, b1] = GEO[pl].art;
      const [x0, x1] = q[1] === 'l' ? [0, midX] : [midX, r.width], [y0, y1] = q[0] === 't' ? [top, midY] : [midY, bot];
      for (let i = 0; i < 48; i++) {
        const x = span(x0, x1), y = span(y0, y1);
        const art = { x: x + a0 * s, y: y + b0 * s, w: (a1 - a0) * s, h: (b1 - b0) * s };   // where he and the hole are drawn
        const m = 2 * s;                          // a little air between him and the nearest word
        if (art.y < top || art.y + art.h > bot || avoid.some((a) => art.x - m < a.x + a.w && a.x < art.x + art.w + m && art.y - m < a.y + a.h && a.y < art.y + art.h + m)) continue;
        const score = edge(art, q, top, bot);
        if (!best || score < best.score) best = { x, y, q, pl, score };
      }
      if (best) break;                            // this quarter has a clear spot
    }
    if (!best) return null;
    lastQuad.set(sec, best.q);
    if (C.debug) quads(sec, top, bot, best.q);
    return { x: best.x + GEO[best.pl].hx * s, y: best.y + GEO[best.pl].hy * s, p: best.pl, q: best.q };
  }
  // Every line of text in `sec`, as boxes in sec's own px (text sitting loose in a div counts too, not only p, li …).
  function texts(sec, r) {
    const out = [], w = document.createTreeWalker(sec, NodeFilter.SHOW_TEXT, { acceptNode: (n) =>
      /\S/.test(n.data) && n.parentElement && !n.parentElement.closest('.nobody-t, .nobody-quads, script, style') ? 1 : 2 });
    const range = document.createRange();
    for (let n; (n = w.nextNode());) {
      range.selectNodeContents(n);
      for (const b of range.getClientRects()) if (b.width && b.height) out.push({ x: b.left - r.left, y: b.top - r.top, w: b.width, h: b.height, weight: 1 });
    }
    return out;
  }
  // Everything else you can see in `sec` (Connor: "or other elements … he needs to find a blank area"): media and
  // fields, and any box with a fill, border or shadow (a card, a rule, a key). A wrapper that fills most of the
  // section is the ground he's on, not a thing on it.
  function painted(sec, r) {
    const out = [], whole = r.width * r.height * 0.6;
    for (const e of sec.querySelectorAll('*')) {
      if (box.contains(e) || e.closest('.nobody-t, .nobody-quads')) continue;
      const b = e.getBoundingClientRect();
      if (!b.width || !b.height || b.width * b.height > whole) continue;
      const cs = getComputedStyle(e);
      if (cs.visibility === 'hidden' || +cs.opacity === 0) continue;
      const bg = cs.backgroundColor.match(/[\d.]+/g);
      const seen = /^(IMG|SVG|VIDEO|CANVAS|IFRAME|PICTURE|HR|INPUT|TEXTAREA|SELECT|BUTTON|OBJECT|EMBED)$/i.test(e.tagName)
        || (bg && (bg.length < 4 || +bg[3] > 0)) || cs.backgroundImage !== 'none' || cs.boxShadow !== 'none'
        || ['Top', 'Right', 'Bottom', 'Left'].some((k) => parseFloat(cs['border' + k + 'Width']) > 0 && cs['border' + k + 'Style'] !== 'none');
      if (seen) out.push({ x: b.left - r.left, y: b.top - r.top, w: b.width, h: b.height, weight: 1 });
    }
    return out;
  }
  const spotAt = (o) => ({ x: o.at.x, y: o.at.y, p: o.at.place || (o.at.flipped ? 'ceiling' : 'floor'), q: 'at' });
  // The hole's centre in page px (where the trail starts).
  function holeOnPage() {
    const r = box.getBoundingClientRect(), s = scale();
    return { x: r.left + scrollX + GEO[place].hx * s, y: r.top + scrollY + GEO[place].hy * s };
  }

  // MARK: the trail underground
  // A faint pixel circle that runs from the hole he left to the one he's making: a shadow on paper, a glint
  // on ink, coloured art pixel by art pixel so it's right as it crosses from one section into the next.
  // It follows a curve (two random bends, often an S) and now and then loops the loop on the way. Crumbs
  // fade behind it. Drawn on one fixed canvas in whole art pixels, snapped to the page so it never shimmers.
  const tcv = document.createElement('canvas'); tcv.className = 'nobody-trail'; tcv.setAttribute('aria-hidden', 'true');
  const tctx = tcv.getContext('2d');
  const T = { pos: null, alpha: 0, want: 0, since: 0, crumbs: [], raf: 0, move: null, drops: [], splats: [], last: 0, bonked: false, bumped: false };
  const RING = ['..#####..', '.#######.', '#########', '#########', '#########', '#########', '#########', '.#######.', '..#####..'];
  const CORE = ['..###..', '.#####.', '#######', '#######', '#######', '.#####.', '..###..'];
  const CRUMB = ['##', '##'];
  const DROP = ['#', '#'], SPLAT = ['#.#.#', '.###.'];
  // The mug's mouth on the ceiling and the walls (the mug turns with him, so it's upside down or on its side),
  // in art pixels, and which way the coffee pours out of it.
  const MOUTH = { ceiling: [25.5, 21.5, 0, 1], left: [21.5, 25.5, 1, 0], right: [14.5, 10.5, -1, 0] };
  function spill() {
    const m = MOUTH[place]; if (!m) return;
    const s = scale(), r = box.getBoundingClientRect();
    T.drops.push({ x: r.left + scrollX + (m[0] + rand(-1.5, 1.5)) * s, y: r.top + scrollY + m[1] * s, vx: m[2] * rand(0.04, 0.09), vy: m[3] * 0.05 });
    kick();
  }
  const darkCache = new Map();
  function sizeTrail() {
    const d = devicePixelRatio || 1, w = document.documentElement.clientWidth, h = document.documentElement.clientHeight;
    tcv.width = Math.round(w * d); tcv.height = Math.round(h * d); tcv.style.width = w + 'px'; tcv.style.height = h + 'px';
  }
  // How fast you're scrolling, in px per ms: `quick` fades in a fifth of a second (the shadow keeping up),
  // `recent` over about a second (how briskly the next trip goes).
  const V = { quick: 0, recent: 0, at: 0, y: 0 };
  const speed = (k, t) => V[k] * Math.pow(0.5, (t - V.at) / (k === 'quick' ? 200 : 1100));
  function sawScroll(t) {
    const dt = Math.max(8, t - V.at), v = Math.abs(scrollY - V.y) / dt;
    V.quick = Math.max(speed('quick', t), v); V.recent = Math.max(speed('recent', t), v); V.at = t; V.y = scrollY;
  }
  function showTrail(on) { T.want = on ? 1 : 0; if (on) T.since = now(); kick(); }
  function kick() { if (!T.raf) T.raf = requestAnimationFrame(frame); }
  function frame() {
    T.raf = 0;
    const t = now(), s = scale(), d = devicePixelRatio || 1;
    const dt0 = Math.min(50, t - (T.last || t));
    if (T.move) T.move(t);
    else if (T.pos && status === 'away' && !resting) follow(dt0, t);
    if (!T.move && T.want && resting && t - T.since > 4000) T.want = 0;   // gone down his hole (left alone): it fades
    if (C.ping && T.pos && T.alpha > 0.3 && (T.move || T.moving)) pingAt(t);
    T.alpha += (T.want - T.alpha) * 0.2;
    T.crumbs = T.crumbs.filter((c) => t - c.born < 650);
    tctx.setTransform(d, 0, 0, d, 0, 0); tctx.clearRect(0, 0, tcv.width, tcv.height);
    const inv = document.documentElement.classList.contains('nobody-party');     // the party swaps every section
    const rects = secs.map((e) => [e.getBoundingClientRect(), darkCache.get(e) !== inv]);
    const bodyDark = darkCache.get(document.body);
    const darkAt = (x, y) => { for (const [r, k] of rects) if (x >= r.left && x < r.right && y >= r.top && y < r.bottom) return k; return bodyDark !== inv; };
    const blot = (p, rows, a) => {
      if (a < 0.004) return;
      const n = rows.length, ox = Math.round(p.x / s - n / 2) * s - scrollX, oy = Math.round(p.y / s - n / 2) * s - scrollY;
      if (ox > innerWidth || oy > innerHeight || ox + n * s < 0 || oy + n * s < 0) return;
      for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
        if (rows[r][c] !== '#') continue;
        const x = ox + c * s, y = oy + r * s;
        // On ink it's brighter than the shadow is dark: a faint glint reads fainter on black (Connor: whiter).
        tctx.fillStyle = darkAt(x + s / 2, y + s / 2) ? `rgba(255,255,255,${Math.min(1, a * 2.6)})` : `rgba(22,22,20,${a})`;
        tctx.fillRect(x, y, s, s);
      }
    };
    // Spilt coffee: drops fall with gravity down the page, and splat at the bottom of it.
    const dt = Math.min(50, t - (T.last || t)); T.last = t;
    const floorY = document.documentElement.scrollHeight - s;
    T.drops = T.drops.filter((d) => {
      d.vy = Math.min(1.6, d.vy + 0.0025 * dt); d.x += d.vx * dt; d.y += d.vy * dt; d.vx *= 0.99;
      if (d.y < floorY) return true;
      T.splats.push({ x: d.x, y: floorY, born: t }); return false;
    });
    T.splats = T.splats.filter((p) => t - p.born < 900);
    for (const d of T.drops) blot(d, DROP, 0.85);
    for (const p of T.splats) blot(p, SPLAT, 0.8 * (1 - (t - p.born) / 900));
    for (const c of T.crumbs) if (!T.pos || Math.hypot(c.x - T.pos.x, c.y - T.pos.y) > 5 * s) blot(c, CRUMB, 0.09 * (1 - (t - c.born) / 650));
    if (T.pos) {
      const breathe = T.move ? 1 : 0.85 + 0.15 * Math.sin(t / 380);   // waiting: it breathes a little
      blot(T.pos, RING, 0.055 * T.alpha * breathe); blot(T.pos, CORE, 0.1 * T.alpha * breathe);
    }
    if (T.move || T.alpha > 0.01 || T.want || T.crumbs.length || T.drops.length || T.splats.length) kick();
  }
  // While he's underground the shadow stays with you (Connor: "follow the user … connected to the user's
  // experience and gaze"): scroll, and it keeps to the middle band of the screen, moving at a steady, methodical
  // pace, quicker the faster you scroll; scroll very fast and it can fall behind off the edge, then catch up.
  function follow(dt, t) {
    const vh = innerHeight, vw = document.documentElement.clientWidth;
    const top = scrollY + vh * 0.2, bot = scrollY + vh * 0.8, ty = Math.min(Math.max(T.pos.y, top), bot), dy = ty - T.pos.y;
    T.moving = Math.abs(dy) > 0.5;
    if (!T.moving) return;
    const step = (0.12 + Math.min(2.4, speed('quick', t) * 1.3) + Math.abs(dy) * 0.004) * dt;   // far behind: catches up
    T.pos = { x: Math.min(Math.max(T.pos.x + Math.sin(t / 520) * 0.04 * dt, scrollX + vw * 0.06), scrollX + vw * 0.94),
              y: T.pos.y + Math.sign(dy) * Math.min(Math.abs(dy), step) };
    crumb(); T.since = t; T.want = 1;
  }
  // A word his shadow runs into gives a little hop (Connor: "a ping … if he accidentally runs into words").
  // The word is wrapped in a span for the hop and unwrapped after, text untouched; never in a form field or
  // a selection, never with Reduce Motion.
  const pinged = new Map();
  let pingCheck = 0;
  function pingAt(t) {
    if (t - pingCheck < 50 || still.matches) return;
    pingCheck = t;
    const sel = getSelection(); if (sel && !sel.isCollapsed) return;
    const x = T.pos.x - scrollX, y = T.pos.y - scrollY;
    const pos = document.caretPositionFromPoint ? document.caretPositionFromPoint(x, y) : null;
    const rg = pos ? { node: pos.offsetNode, off: pos.offset } : (document.caretRangeFromPoint && (() => { const r = document.caretRangeFromPoint(x, y); return r && { node: r.startContainer, off: r.startOffset }; })());
    if (!rg || !rg.node || rg.node.nodeType !== 3) return;
    const el = rg.node.parentElement;
    if (!el || el.closest('.nobody-t, .nobody-ping, .lab, input, textarea, select, [contenteditable], button') || !secs.some((sec) => sec.contains(el))) return;
    const text = rg.node.data;
    let a = rg.off, b = rg.off;
    while (a > 0 && /\S/.test(text[a - 1])) a--;
    while (b < text.length && /\S/.test(text[b])) b++;
    if (b - a < 2) return;
    const range = document.createRange(); range.setStart(rg.node, a); range.setEnd(rg.node, b);
    const box2 = range.getBoundingClientRect(), pad = 3 * scale();
    if (x < box2.left - pad || x > box2.right + pad || y < box2.top - pad || y > box2.bottom + pad) return;   // only right under it
    const key = text.slice(a, b) + '@' + Math.round(box2.left) + ',' + Math.round(box2.top + scrollY);
    if (t - (pinged.get(key) || -1e9) < 1500) return;
    pinged.set(key, t);
    const span = document.createElement('span'); span.className = 'nobody-ping';
    try { range.surroundContents(span); } catch (e) { return; }
    const undo = () => { if (!span.parentNode) return; const parent = span.parentNode; span.replaceWith(...span.childNodes); parent.normalize(); };
    span.addEventListener('animationend', undo, { once: true }); setTimeout(undo, 600);
    if (!T.bumped) { T.bumped = true; T.bonked = Math.random() < C.bonkChance; }   // the trip's first bump: 30% he comes up dizzy
  }
  function crumb() {
    const l = T.crumbs[T.crumbs.length - 1], s = scale();
    if (!l || Math.hypot(T.pos.x - l.x, T.pos.y - l.y) >= 3 * s) T.crumbs.push({ x: T.pos.x, y: T.pos.y, born: now() });
  }
  // Underground from wherever he is to a new hole in `el`, then out. You moved on while he was on his way?
  // He waits where he got to, and sets off again from there.
  function travel(el, o = {}) {
    const spot = o.at ? spotAt(o) : placeIn(el);
    if (!spot) { if (status === 'away') awaySince = now() - tunnelFor + 800; return; }   // nowhere clear: look again shortly
    if (!C.trail || still.matches || !T.pos) { showTrail(false); surface(el, o, spot); return; }
    status = 'tunnelling'; going = el;
    const s = scale(), m = 6 * s;
    const end = () => { const r = el.getBoundingClientRect(); return { x: r.left + scrollX + el.clientLeft + spot.x, y: r.top + scrollY + el.clientTop + spot.y }; };
    // From where he is, or from just off the edge of the screen on his side of it.
    const A0 = { x: Math.min(Math.max(T.pos.x, scrollX - m), scrollX + innerWidth + m), y: Math.min(Math.max(T.pos.y, scrollY - m), scrollY + innerHeight + m) };
    const E0 = end(), D = Math.hypot(E0.x - A0.x, E0.y - A0.y);
    // A steady, methodical trip (Connor: slower, "not so sporadic"); brisker if you were scrolling fast.
    const brisk = 1 + Math.min(1.5, speed('recent', now()) * 1.2);
    const T1 = Math.min(1400, Math.max(700, 450 + D * 0.8)) / brisk;
    const bend = Math.min(D, 520), side = () => (Math.random() < 0.5 ? -1 : 1);
    const a1 = rand(0.3, 0.65) * bend * side(), a2 = rand(0.3, 0.65) * bend * (Math.random() < 0.6 ? -Math.sign(a1) : Math.sign(a1));
    const ease = (x) => 0.5 - 0.5 * Math.cos(Math.PI * x), dease = (x) => 0.5 * Math.PI * Math.sin(Math.PI * x);
    const looping = D > 16 * s && Math.random() < C.loopChance;
    // The path keeps to the screen (Connor: it should rarely go off it): its bends are held inside the window, so
    // the whole curve is, and a loop always swings toward the middle.
    const cl = (x, y) => { const mm = 10 * s, vw = document.documentElement.clientWidth;
      return [Math.min(Math.max(x, scrollX + mm), scrollX + vw - mm), Math.min(Math.max(y, scrollY + mm), scrollY + innerHeight - mm)]; };
    const tL = T1 * rand(0.35, 0.6);
    let r = rand(9, 13) * s, turn = side();                       // bigger loops (Connor)
    const bez = (b, E) => {
      const dx = E.x - A0.x, dy = E.y - A0.y, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L, u = 1 - b;
      const [c1x, c1y] = cl(A0.x + dx * 0.3 + nx * a1, A0.y + dy * 0.3 + ny * a1), [c2x, c2y] = cl(A0.x + dx * 0.7 + nx * a2, A0.y + dy * 0.7 + ny * a2);
      return { x: u * u * u * A0.x + 3 * u * u * b * c1x + 3 * u * b * b * c2x + b * b * b * E.x,
               y: u * u * u * A0.y + 3 * u * u * b * c1y + 3 * u * b * b * c2y + b * b * b * E.y };
    };
    if (looping) {
      // Which way the loop swings: toward the middle of the screen, and smaller if it still wouldn't fit.
      const b = ease(tL / T1), P = bez(b, E0), Q = bez(Math.min(1, b + 0.01), E0), l = Math.hypot(Q.x - P.x, Q.y - P.y) || 1;
      const nx = -(Q.y - P.y) / l, ny = (Q.x - P.x) / l, vw = document.documentElement.clientWidth;
      const inside = (k) => { const x = P.x + nx * k * 2 * r - scrollX, y = P.y + ny * k * 2 * r - scrollY; return x > 8 * s && x < vw - 8 * s && y > 8 * s && y < innerHeight - 8 * s; };
      if (!inside(turn)) turn = -turn;
      while (!inside(turn) && r > 5 * s) r -= s;
    }
    // The loop runs at the speed he was going, so it doesn't lurch.
    const T2 = looping ? Math.min(900, Math.max(420, (2 * Math.PI * r) / Math.max(0.15, (D * dease(tL / T1)) / T1))) / brisk : 0;
    const t0 = now();
    showTrail(true);
    T.move = (t) => {
      const tau = t - t0, E = end();
      let b, ox = 0, oy = 0;
      if (looping && tau >= tL && tau < tL + T2) {
        b = ease(tL / T1);
        const p1 = bez(Math.max(0, b - 0.005), E), p2 = bez(Math.min(1, b + 0.005), E);
        let tx = p2.x - p1.x, ty = p2.y - p1.y; const l = Math.hypot(tx, ty) || 1; tx /= l; ty /= l;
        const nx = -ty * turn, ny = tx * turn, w = 2 * Math.PI * (tau - tL) / T2;
        ox = r * (Math.sin(w) * tx + (1 - Math.cos(w)) * nx); oy = r * (Math.sin(w) * ty + (1 - Math.cos(w)) * ny);
      } else b = ease(Math.min(1, (looping && tau >= tL + T2 ? tau - T2 : tau) / T1));
      const p = bez(b, E); T.pos = { x: p.x + ox, y: p.y + oy }; crumb();
      if (tau >= T1 + T2) { T.move = null; arrive(); }
    };
    kick(); say();
    function arrive() {
      T.pos = end();
      if (o.at || held || (now() - lastScroll > C.quietMs && focus() === el)) { showTrail(false); surface(el, o, spot); }
      else { status = 'away'; going = null; awaySince = now() - tunnelFor; T.since = now(); say(); }
    }
  }

  // Out of a new hole in `el`.
  function surface(el, o = {}, spot) {
    // His home's own colour (a section's is known from before any party), and during a party the swapped one.
    status = 'surfacing'; diving = false; going = null; home = el; homeDark = darkCache.has(el) ? darkCache.get(el) : isDark(el);
    if (party && !darkCache.has(el)) el.classList.add(homeDark ? 'nobody-to-paper' : 'nobody-to-ink');   // a chat window swaps too
    theme = homeDark !== party ? DARK : 'paper';
    spot = spot || (o.at ? spotAt(o) : placeIn(el));
    if (!spot) return;
    const q = spot.q;
    putHole(el, spot.x, spot.y, spot.p);
    box.hidden = false;
    mood = party ? 'party' : o.state || (C.react && atEnd() && !endSeen ? (endSeen = true, 'sparkle') : pick(mood));   // the party follows him
    if (T.bonked && !party && !o.state) mood = 'rocking';   // a word he ran into: X eyes, dizzy
    T.bonked = T.bumped = false;
    nextFlip = now() + rand(...C.flipEveryMs);
    // Back in a section you've already read (not the one he just left): a hop hello, once a section.
    const hello = !o.at && read.has(el) && el !== lastHome && !greeted.has(el) && !IN_HOLE.has(mood);
    if (hello) greeted.add(el);
    if (!o.at) read.add(el);
    const out = () => { status = 'out'; say(q); };
    const settle = () => (mood === 'idle' ? play('idle') : become(mood));
    // His first appearance on the page: hello (the suite's greeting), once.
    const greet = firstOut && !o.at && states.hello && !IN_HOLE.has(mood); firstOut = false;
    play('hole_open', () => {
      if (IN_HOLE.has(mood)) { out(); play(mood); return; }
      play('portal_exit', () => { out(); greet ? play('hello', settle) : hello ? play('idle_hop', settle) : settle(); });
    });
    say(q);
  }
  // Down, and the hole closes behind him.
  function leave(then) {
    status = 'leaving'; diving = true; clearTimeout(later);
    lastHome = home; T.pos = holeOnPage(); T.crumbs = []; afterLeave = then || null;
    // Nobody can see him (you've scrolled on): he's simply gone, and the tunnelling starts at once.
    if (!onScreen()) { vanish(); return; }
    const gone = () => {
      box.hidden = true; status = 'away'; awaySince = now(); tunnelFor = C.tunnelMs + rand(0, C.tunnelJitterMs);
      if (C.trail && !still.matches) showTrail(true);            // the circle where the hole was: he's down there
      say(); const f = afterLeave; afterLeave = null; f && f();
    };
    const close = () => play('hole_close', gone);
    // The hole stays a moment after he's gone, and now and then his eyes watch you from it.
    const linger = () => {
      if (still.matches) { close(); return; }
      if (Math.random() < C.peekChance) { play('tiny_peek'); later = setTimeout(() => { play('empty_portal'); later = setTimeout(close, C.lingerMs); }, C.peekMs); }
      else { play('empty_portal'); later = setTimeout(close, C.lingerMs); }
    };
    if (IN_HOLE.has(cur) || cur === 'empty_portal') close(); else become('leave_floor', linger);
    say();
  }
  // Scrolled off screen mid-dive or mid-way out (Connor): gone at once, no animation, so he and his shadow are
  // never both in view. The shadow starts where his hole was and follows you in.
  let afterLeave = null, firstOut = true;
  function vanish() {
    stop(); clearTimeout(later);
    if (status !== 'leaving') { lastHome = home; T.pos = holeOnPage(); T.crumbs = []; }
    box.hidden = true; status = 'away'; awaySince = now(); tunnelFor = C.tunnelMs + rand(0, C.tunnelJitterMs);
    if (C.trail && !still.matches) showTrail(true);
    say(); const f = afterLeave; afterLeave = null; f && f();
  }
  // Would he fit if he came out the other side? Hanging he reaches 14 art pixels lower than standing (and
  // standing, 14 higher; on a wall, 14 further across), so a turn near the window's edge pushed his body off
  // it: clipped (Connor saw it).
  function otherSideFits() {
    const s = scale(), r = box.getBoundingClientRect(), o = GEO[place].other, [dx, dy] = GEO[place].shift, [a0, b0, a1, b1] = GEO[o].art;
    const L = r.left + dx * s, Tp = r.top + dy * s;
    const art = { l: L + a0 * s, r: L + a1 * s, t: Tp + (b0 - 1) * s, b: Tp + (b1 + 1) * s };
    if (art.t < 0 || art.b > document.documentElement.clientHeight || art.l < 0 || art.r > document.documentElement.clientWidth) return false;
    for (const e of document.body.children) {
      if (e === tcv || e.contains(box)) continue;
      const cs = getComputedStyle(e);
      if ((cs.position !== 'fixed' && cs.position !== 'sticky') || cs.display === 'none') continue;
      const b = e.getBoundingClientRect();
      if (b.width && b.height && b.left < art.r && b.right > art.l && b.top < art.b && b.bottom > art.t) return false;
    }
    return true;
  }
  // Down, a beat in the empty hole so you can turn him round in your head, and out the other side.
  function flipThrough() {
    if (status !== 'out' || still.matches) return;
    if (!otherSideFits()) { nextFlip = now() + rand(4000, 9000); return; }   // no room that way: later
    status = 'leaving'; diving = false;
    become('leave_floor', () => {
      play('empty_portal');
      later = setTimeout(() => {
        const s = scale(), [dx, dy] = GEO[place].shift;               // the hole stays exactly where it was
        box.style.left = parseFloat(box.style.left) + dx * s + 'px'; box.style.top = parseFloat(box.style.top) + dy * s + 'px';
        setPlace(GEO[place].other);
        // Back into his mood as it is now (a party may have ended while he was turning).
        play('portal_exit', () => { status = 'out'; mood === 'idle' ? play('idle') : become(mood); say(); });
      }, C.flipPauseMs);
    });
    say();
  }
  // Only by triple-click, and only sometimes: every section swaps paper and ink and he parties.
  // His own home goes dark too, in case it isn't a section (a chat window).
  const partyEls = () => [...new Set(secs.concat(document.body, home ? [home] : []))];
  const darkOf = (e) => (darkCache.has(e) ? darkCache.get(e) : e === home ? homeDark : isDark(e));
  function startParty() {
    // Every section swaps (Connor): paper ones go ink, ink ones go paper, and so does his home if it isn't a
    // section (a chat window). He's drawn for his home's new colour.
    party = true; document.documentElement.classList.add('nobody-party');
    for (const e of partyEls()) e.classList.add(darkOf(e) ? 'nobody-to-paper' : 'nobody-to-ink');
    theme = homeDark ? 'paper' : DARK; mood = 'party'; become('party');
    clearTimeout(partyT);
    // When it ends he goes back to something else, but only if he's out: mid-dive or mid-turn, starting a
    // new animation cut the dive's own chain short and left him stuck "leaving" for good.
    partyT = setTimeout(() => { endParty(); mood = pick('party'); if (status === 'out') become(mood); say(); }, C.partyMs);
    say();
  }
  function endParty(quiet) {
    clearTimeout(partyT); party = false;
    document.documentElement.classList.remove('nobody-party');
    for (const e of document.querySelectorAll('.nobody-to-paper, .nobody-to-ink')) e.classList.remove('nobody-to-paper', 'nobody-to-ink');
    theme = homeDark ? DARK : 'paper';
    if (!quiet) say();
  }
  // A triple-click is random, but a look stays away for the next REMEMBER triple-clicks once shown, the party too
  // (Connor, 2026-12-09: never "the same one or a recent one within 3-4 different triple clicks").
  const REMEMBER = 4, recent = [];
  const shown = (k) => { recent.push(k); if (recent.length > REMEMBER) recent.shift(); };
  function pickFresh() {
    const keys = Object.keys(POOL).filter((k) => k !== cur && k !== mood && !recent.includes(k) && states[k]);
    if (!keys.length) return pick(cur);
    let n = Math.random() * keys.reduce((s, k) => s + POOL[k], 0);
    for (const k of keys) { n -= POOL[k]; if (n <= 0) return k; }
    return keys[keys.length - 1];
  }
  let taps = [], triples = 0;
  function triple() {
    if (status !== 'out') return;
    triples += 1;
    if (C.meet && triples >= 3) { leave(() => { location.href = C.meet; }); return; }
    if (!party && !recent.includes('party') && Math.random() < C.partyChance) { shown('party'); startParty(); return; }
    if (party) endParty();
    mood = pickFresh(); shown(mood); become(mood); say();
  }
  hit.addEventListener('click', () => {
    const t = now(); taps = taps.filter((x) => t - x < 650).concat(t);
    if (taps.length >= 3) { taps = []; triple(); }
  });

  // MARK: following you
  let secs = [], lastScroll = -1e9, lastInput = now(), pending = null, pendingSince = 0;
  function focus() {
    let best = null, most = 0; const vh = innerHeight;
    for (const s of secs) { const r = s.getBoundingClientRect(), v = Math.min(r.bottom, vh) - Math.max(r.top, 0); if (v > most) { most = v; best = s; } }
    return most >= Math.min(220, vh * 0.4) ? best : null;
  }
  const onScreen = () => { const r = box.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; };
  function tick() {
    const t = now();
    if ((status === 'out' || status === 'surfacing' || status === 'leaving') && !held && !onScreen()) { vanish(); return; }   // off screen: gone, at once
    if (held || status === 'surfacing' || status === 'leaving') return;
    const f = focus();
    if (f !== pending) { pending = f; pendingSince = t; }
    const quiet = t - lastScroll > C.quietMs, settled = quiet && f && t - pendingSince >= C.dwellMs;
    if (status === 'tunnelling') { if (settled && f !== going) travel(f); return; }   // you've settled somewhere else: turn
    if (status === 'out') {
      // You've stopped somewhere else (or this section scrolled on): he leaves at once, and tunnels while the
      // new section's dwell runs, so he's up in it 1–2 s after you stop. A fast scroll never stops.
      if (quiet && (f !== home || !onScreen())) { leave(); return; }
      if (party) return;
      // His mood, not the frame playing: the settle into sleep outlasts a tick, and checking `cur` restarted
      // it every tick, so he flickered between the first settle frames forever (Connor saw it, 2026-12-08).
      // Nothing moving on the page for 30 s (Connor): he dives and the hole closes. Asleep by then, he goes
      // from sleep. He comes back the moment you move, scroll, tap or type.
      if (t - lastInput > C.goneAfterMs) { resting = true; leave(); return; }
      if (mood !== 'sleep' && t - lastInput > C.sleepAfterMs) { mood = 'sleep'; become('sleep'); say(); return; }
      if (mood !== 'sleep' && t > nextFlip) flipThrough();
      return;
    }
    if (resting) return;                                 // gone until you move
    if (settled && t - awaySince >= tunnelFor) travel(f);
  }
  function woke() {
    lastInput = now();
    if (resting) { resting = false; say(); }             // back he comes: the trail runs from where he went down
    if (status === 'out' && mood === 'sleep') { mood = 'idle'; become('surprised'); say(); }   // Alert, then idle
  }
  // MARK: reacting to the page
  const atEnd = () => innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
  // Only while he's out, awake and not partying, and only to things in his own section.
  const free = () => C.react && status === 'out' && !party && mood !== 'sleep' && !IN_HOLE.has(mood);
  function react(key) {
    if (!free() || mood === key) return;
    mood = key; nextFlip = now() + rand(...C.flipEveryMs); become(key); say();
  }
  let selT = 0;
  document.addEventListener('selectionchange', () => {
    clearTimeout(selT);
    selT = setTimeout(() => {
      const sel = getSelection();
      if (!sel || sel.isCollapsed || String(sel).trim().length < 3 || !home) return;
      if (home.contains(sel.anchorNode)) react('detective');              // Investigating
    }, 400);
  });
  let restT = 0;
  document.addEventListener('pointerover', (e) => {
    const a = e.target.closest && e.target.closest('a[href]');
    clearTimeout(restT);
    if (a && home && home.contains(a)) restT = setTimeout(() => react('confused'), C.linkRestMs);   // Curious
  });
  document.addEventListener('pointerout', (e) => { if (e.target.closest && e.target.closest('a[href]')) clearTimeout(restT); });
  addEventListener('scroll', () => {
    lastScroll = now(); woke(); sawScroll(lastScroll); if (T.pos && status === 'away') kick();
    // Delighted, once, when you reach the end: here if you can see him, else as he comes up at the end.
    if (atEnd()) { if (!endSeen && free() && onScreen()) { endSeen = true; react('sparkle'); } }
    else if (scrollY < document.documentElement.scrollHeight / 2) endSeen = false;  // scrolled well back up: again next time
  }, { passive: true });
  for (const e of ['pointermove', 'pointerdown', 'keydown', 'touchstart']) addEventListener(e, woke, { passive: true });

  // MARK: for the lab, and later a chat window
  let report = () => {};
  // What he says (the Nobody Lexicon, docs/nobody/site/says.js; only where the site bundle carries it): a new line
  // each time his look changes, as in Nowhere. Diving down his hole, and away, he's "away" (the Nowhere lines); a
  // turn through the hole isn't a dive and changes nothing.
  const says = window.NobodySays ? window.NobodySays.make(hit, () => theme !== 'paper') : null;
  function say(q) {
    if (says) says.look(status === 'away' || status === 'tunnelling' || (status === 'leaving' && diving) ? 'away'
      : party || cur === 'party' ? 'party' : mood);
    report({ status, mood: cur === 'party' ? 'party' : mood, place, flipped: place === 'ceiling', quad: q, home, party, to: going, resting }); }
  function quads(sec, top, bot, q) {
    let o = sec.querySelector(':scope > .nobody-quads');
    if (!o) { o = document.createElement('div'); o.className = 'nobody-quads'; sec.appendChild(o); }
    const w = sec.getBoundingClientRect().width, h = bot - top;
    Object.assign(o.style, { left: 0, top: top + 'px', width: w + 'px', height: h + 'px' });
    o.innerHTML = ['tl', 'tr', 'bl', 'br'].map((k) => `<i style="left:${k[1] === 'l' ? 0 : 50}%;top:${k[0] === 't' ? 0 : 50}%;width:50%;height:50%;${k === q ? 'background:rgba(122,31,209,.07)' : ''}"></i>`).join('');
  }
  window.Nobody = {
    // Summon him to any element: { at: {x, y, place} in its own px (else a random quarter), state, stay }.
    goTo(el, o = {}) {
      held = !!o.stay;
      const go = () => setTimeout(() => travel(el, o), Math.max(0, tunnelFor - (now() - awaySince)));
      if (status === 'out') leave(go);
      else if (status === 'away') go();
      else if (status === 'tunnelling') { T.move = null; status = 'away'; go(); }   // on his way somewhere: turn
      else setTimeout(() => window.Nobody.goTo(el, o), 250);       // mid-move: as soon as he's done
    },
    // Let him go. `carry`: he takes the note down his hole with him (the suite's carry_note; Vibe Check's "empty
    // your head", the chat window closing), then he's free to follow you again.
    release(o = {}) {
      if (o.carry && status === 'out' && home && !still.matches && states.carry_note) {
        status = 'leaving'; clearTimeout(later); lastHome = home; T.pos = holeOnPage(); T.crumbs = []; afterLeave = null;
        become('carry_note', () => play('hole_close', () => {
          box.hidden = true; status = 'away'; awaySince = now(); tunnelFor = C.tunnelMs + rand(0, C.tunnelJitterMs);
          if (C.trail) showTrail(true); held = false; say();
        }));
        say(); return;
      }
      held = false;
    },
    triple, flip: flipThrough,
    party() { if (status === 'out' && !party) startParty(); },
    onChange(fn) { report = fn; say(); },
    get state() { return { status, mood, place, flipped: place === 'ceiling', party, home, to: going, theme, trail: T.pos && { ...T.pos } }; },
  };

  function start() {
    // The party: every section, the page and his home swap paper and ink, gliding there and back.
    const all = `body,:is(${C.sections})`;
    const partyCss = `.nobody-to-ink{background-color:#161614!important;color:#f5f3eb!important}
.nobody-to-paper{background-color:#f5f3eb!important;color:#161614!important}
${all}{transition:background-color .45s,color .45s}`;
    const st = document.createElement('style'); st.textContent = css + partyCss; document.head.appendChild(st);
    secs = [...document.querySelectorAll(C.sections)];
    for (const e of secs.concat(document.body)) darkCache.set(e, isDark(e));   // before any party
    sizeTrail(); document.body.appendChild(tcv); addEventListener('resize', sizeTrail);
    awaySince = now() - C.tunnelMs + 300;        // the first hole opens soon after you settle
    setInterval(tick, 150);
    // Coffee, held upside down or on its side: it spills, and the drops fall all the way down the page (Connor).
    // Its own timer, so it spills wherever he is, a chat window included.
    setInterval(() => { if (C.spill && status === 'out' && cur === 'coffee' && place !== 'floor' && !still.matches && Math.random() < 0.55) spill(); }, 150);
  }
  Promise.all(Object.values(img).map((i) => i.decode().catch(() => {}))).then(() => {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  });
})();

(() => {
  const CHANCE = 1 / 60, SEEN_MS = [6000, 30000], SHOWN_MS = 700;
  const mark = [...document.querySelectorAll('.mark')].find((m) => !m.querySelector('img, svg') && !m.textContent.trim());
  if (!mark || Math.random() >= CHANCE) return;
  const need = SEEN_MS[0] + Math.random() * (SEEN_MS[1] - SEEN_MS[0]);
  let inView = 0, since = 0, done = false, t = 0;
  const io = new IntersectionObserver(([e]) => {
    if (e.isIntersecting && e.intersectionRatio >= 0.9) { since = performance.now(); tick(); }
    else { inView += since ? performance.now() - since : 0; since = 0; clearTimeout(t); }
  }, { threshold: [0, 0.9] });
  io.observe(mark);
  document.addEventListener('visibilitychange', () => { if (document.hidden) { inView += since ? performance.now() - since : 0; since = 0; clearTimeout(t); } });
  function tick() {
    clearTimeout(t);
    if (done || !since || document.hidden) return;
    const left = need - inView - (performance.now() - since);
    if (left > 0) { t = setTimeout(tick, Math.min(left, 1000)); return; }
    done = true; io.disconnect(); look();
  }
  function look() {
    const cs = getComputedStyle(mark);
    const inner = mark.clientWidth;                       // the empty middle
    if (inner < 24) return;
    if (cs.position === 'static') mark.style.position = 'relative';
    const px = Math.max(1, Math.round(inner / 40));       // one art pixel
    const w = 2 * px, h = 3 * px, gap = 4 * px;
    const box = document.createElement('div');
    box.setAttribute('aria-hidden', 'true');
    Object.assign(box.style, { position: 'absolute', left: Math.round((inner - (2 * w + gap)) / 2) + 'px',
      top: Math.round(inner * 0.44 - h / 2) + 'px', width: (2 * w + gap) + 'px', height: h + 'px', pointerEvents: 'none' });
    for (const x of [0, w + gap]) {
      const eye = document.createElement('i');
      Object.assign(eye.style, { position: 'absolute', left: x + 'px', top: 0, width: w + 'px', height: h + 'px', background: cs.borderTopColor });
      box.appendChild(eye);
    }
    mark.appendChild(box);
    const blink = !matchMedia('(prefers-reduced-motion: reduce)').matches && Math.random() < 0.5;
    if (blink) setTimeout(() => { box.style.height = px + 'px'; box.style.top = (parseFloat(box.style.top) + h - px) + 'px';
      box.childNodes.forEach((e) => { e.style.height = px + 'px'; }); }, SHOWN_MS * 0.55);
    if (blink) setTimeout(() => { box.style.height = h + 'px'; box.style.top = (parseFloat(box.style.top) - h + px) + 'px';
      box.childNodes.forEach((e) => { e.style.height = h + 'px'; }); }, SHOWN_MS * 0.55 + 110);
    setTimeout(() => box.remove(), SHOWN_MS);
  }
})();
