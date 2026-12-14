// ELFIE — the Elf on the Shelf. Every real day in December he's somewhere new.
// Dec 25: the top of the Christmas tree. Dec 31: toasting the new year with
// a glass of sparkling (white grape juice) "champagne".
// Find him on Dec 31 and you get a flashback of everywhere he was this month.
//
// Each spot: room, x/y = where he sits (in room pixels, 16 per tile),
// pose = sit | peek | lie | hang | star | toast, prop = optional little extra,
// where = how it's described. To move him, just change the numbers here.
window.LPK = window.LPK || {};

LPK.elfieSpots = {
  1:  { room: "livingRoom",    x: 48,  y: 9,   pose: "sit",   where: "on top of the TV" },
  2:  { room: "kitchen",       x: 224, y: 14,  pose: "sit",   where: "on top of the fridge" },
  3:  { room: "livingRoom",    x: 40,  y: 78,  pose: "sit",   where: "on top of the cat tree (the cats are NOT happy)" },
  4:  { room: "kitchen",       x: 184, y: 132, pose: "peek",  where: "hiding in Orangey's cardboard box", sortY: 120 },
  5:  { room: "backRoom",      x: 160, y: 34,  pose: "sit",   where: "on the fireplace mantel" },
  6:  { room: "masterBedroom", x: 46,  y: 51,  pose: "sit",   prop: "laptop", where: "at Laura's desk, answering her emails" },
  7:  { room: "evansRoom",     x: 52,  y: 86,  pose: "lie",   where: "tucked into Evan's bed with his plushies" },
  8:  { room: "owensRoom",     x: 154, y: 43,  pose: "sit",   prop: "trophy", where: "guarding Owen's trophies" },
  9:  { room: "hallBathroom",  x: 56,  y: 70,  pose: "lie",   prop: "bubbles", where: "taking a bubble bath in the tub" },
  10: { room: "garage",        x: 128, y: 42,  pose: "sit",   prop: "hammer", where: "fixing toys on the workbench" },
  11: { room: "basement",      x: 248, y: 150, pose: "sit",   where: "riding the washing machine" },
  12: { room: "kitchen",       x: 320, y: 24,  pose: "sit",   where: "on top of the cat tower" },
  13: { room: "livingRoom",    x: 256, y: 26,  pose: "hang",  where: "hanging off the family photos" },
  14: { room: "kitchen",       x: 176, y: 44,  pose: "lie",   prop: "bubbles", where: "taking a bath in the kitchen sink" },
  15: { room: "livingRoom",    x: 24,  y: 158, pose: "sit",   where: "sitting on the shoe bench by the front door" },
  16: { room: "backRoom",      x: 255, y: 147, pose: "peek",  where: "peeking out of the cat igloo", sortY: 9000 },
  17: { room: "masterBedroom", x: 122, y: 135, pose: "sit",   where: "on top of the TV dresser" },
  18: { room: "hallway",       x: 40,  y: 30,  pose: "sit",   where: "sitting on the toy pile in the hallway" },
  19: { room: "owensRoom",     x: 170, y: 84,  pose: "sit",   prop: "stitch", where: "playing Owen's Pretendo Stitch" },
  20: { room: "kitchen",       x: 272, y: 112, pose: "sit",   prop: "cookies", where: "on the dining table, eating the cookies" },
  21: { room: "evansRoom",     x: 120, y: 30,  pose: "hang",  where: "hanging from Evan's curtains" },
  22: { room: "basement",      x: 131, y: 60,  pose: "lie",   where: "napping on the old basement couch" },
  23: { room: "livingRoom",    x: 120, y: 152, pose: "peek",  prop: "shoe", where: "sleeping in somebody's shoe" },
  24: { room: "kitchen",       x: 184, y: 45,  pose: "sit",   prop: "milk", where: "next to the milk and cookies for Santa" },
  25: { room: "livingRoom",    x: 292, y: 157, pose: "star",  where: "on top of the Christmas tree!", sortY: 9000 },
  26: { room: "masterBedroom", x: 184, y: 104, pose: "lie",   where: "napping in the big bed (long night)" },
  27: { room: "hallBathroom",  x: 136, y: 100, pose: "sit",   prop: "paper", where: "sitting on the toilet with a magazine (knock first!)" },
  28: { room: "ensuite",       x: 32,  y: 76,  pose: "sit",   prop: "toothbrush", where: "brushing his teeth at the bathroom sink" },
  29: { room: "garage",        x: 200, y: 36,  pose: "sit",   where: "on top of the storage boxes in the garage" },
  30: { room: "backRoom",      x: 34,  y: 36,  pose: "sit",   where: "sitting on the clown's shoulder (brave!)" },
  31: { room: "livingRoom",    x: 168, y: 50,  pose: "toast", prop: "bubbly", where: "on the side table, toasting the new year with sparkling grape juice" },
};
