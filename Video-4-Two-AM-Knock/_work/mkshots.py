R=[l.split("|") for l in """cut|Every night, at two o'clock, this old man knocks on his daughter-in-law's door.|Knuckles knock on a wooden door by lantern light; the old man stands in the snowy veranda; inside, the young woman's eyes snap open.|fist knocks three times, he lifts the lantern, she wakes with a start.
cut|He never comes in.|The closed door between them: he waits outside, his hand flat on the wood.|he leans in, the light swings, he does not touch the latch.
cut|He only asks one question.|Very close: his old face at the crack of the door.|eyes lift, lips part.
cut|Are you awake?|The same face speaking into the crack.|mouth moves, brow worried.
cut|She whispers, yes.|She sits up in bed, blanket at her chin.|she whispers, eyes on the door.
cut|And his footsteps go away.|Lantern light slides away under the door.|the light under the door shrinks, he walks off through the snow.
flow|He's done it since I was a boy. Nobody knows why.|Morning: the husband shrugs over his tea.|shoulders lift, he drinks.
cut|The neighbours say he is mad.|The lane: neighbours whisper as he passes.|a finger taps a temple, heads turn.
cut|So she puts a bolt on the door.|Close: an iron bolt slides across.|hand pushes the bolt home.
flow|But every night, the knock comes back.|Night again: the bolted door shakes softly.|three knocks, the bolt trembles, her eyes open.
flow|Then her husband leaves to work in the city.|Lane at dawn: he walks away with a bundle.|he waves, gets smaller.
cut|Now she is alone, with her little boy, and an old man outside her door.|She holds the boy; behind the door a shadow with a lantern.|she draws the boy closer, the shadow stops.
flow|It is the coldest night of the year.|The courtyard under heavy snow, wind.|snow drives sideways.
cut|The boy is shivering.|The boy curled under a thin blanket.|he trembles, breath shows.
cut|So she carries in the coal stove,|She carries a glowing clay stove through the door.|she walks in, the glow fills the room.
cut|shuts the window, and pushes a cloth under the door.|Hands shut the shutter; hands push a cloth into the gap.|shutter closes, cloth fills the gap, the last light goes.
cut|The room grows warm.|The stove glows, the boy smiles in his sleep.|glow swells, boy settles.
cut|Her head grows heavy…|Her face, lids sinking, the room swims.|head nods, picture sways.
cut|And at two o'clock, he knocks.|The old man's fist on the door.|three knocks.
cut|Are you awake?|His ear against the door, listening.|he asks, waits, the brow tightens.
cut|She hears him. She opens her mouth.|Her cheek on the floor, eyes half open.|lips part slowly.
cut|But nothing comes out.|Close: her mouth, no sound; the stove behind.|mouth moves, the glow pulses.
cut|He knocks again, harder.|His fist pounds the door, lantern swinging.|heavy blows, dust and snow fall.
cut|Her arms won't move.|Her hand on the floor, fingers barely twitch.|fingers strain toward the door.
cut|Then the bolt breaks.|The iron bolt tears out of the wood.|crack, splinters fly.
cut|Freezing air pours in.|The door flies open, snow and lantern light, his figure.|snow whirls in, the glow is blown down.
cut|He drags them both into the snow…|He drags the two through the snowy yard.|step by step, away from the door.
flow|The boy coughs. Then he cries.|The boy's face in the snow light.|cough, then he cries.
cut|And the old man falls to his knees.|The old man sinks to his knees in the snow.|knees hit, head bows.
flow|Thirty winters ago, I lit a stove to keep my daughter warm.|He speaks; then long ago: a young father sets a small stove by a girl's bed.|young hands set down the stove, the girl smiles.
cut|In the morning…|Grey morning light on a closed door.|light creeps over the door.
cut|I knocked.|A young man's fist on that door, waiting.|he knocks once, waits, the hand slides down.
flow|He can't finish.|The old man covers his face; she looks at the stove, hissing in the snow.|he weeps, steam rises.
flow|The next night, at two o'clock, he comes to her door.|The veranda, the lantern, the new door without a bolt.|he walks up, lifts his fist.
cut|But before he can knock, she calls out.|His fist stops an inch from the wood.|fist halts, his eyes widen.
cut|I'm awake, Baba.|She sits up smiling, the boy asleep beside her, window open a hand's width.|she says it, smiles.
flow|For thirty years, they thought he wanted to come in…|The open door: light falls on him in the snow.|light spreads over his face.
cut|He only wanted someone to answer.|He walks away through the snow, lantern low, and for the first time smiles.|slow walk, he looks back, smiles.""".split("\n")]
s="# Shots\n\nPeople: susar (old man), bahu (wife), shohar (husband), munna (the boy); thirty years ago: jawan (the old man, young), beti (his girl).\nPlaces: dalan (veranda and her door, night, snow), kamra (her room, night), barf (yard in snow, night), day: gali, sehanDin, home.\nObject: the lantern outside, the coal stove inside. Nobody is shown dead.\n"
for i,(j,v,a,m) in enumerate(R,1): s+=f'\n### Shot {i:02d} · {a[:60].rstrip()} · join: {j}\n**VO:** "{v}"\n**Seen:** {a}\n**Motion:** {m}\n'
open("SHOTS.md","w").write(s)
