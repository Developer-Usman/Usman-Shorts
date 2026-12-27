S=[
("Villagers say her missing son has come home.","Courtyard, day: a crowd of villagers cheers around a young man in saffron robes.","arms go up, he smiles; camera pushes in on him"),
("But his mother is staring at his head.","The mother stands still behind the cheering crowd; her eyes go up to his head.","push in on her eyes, the crowd sways"),
("In 1977, her boy left for an exam and never came back.","The boy with a school bag turns and waves; then his mother waits at the gate at dusk, the lane empty.","he waves and walks off; the light sinks"),
("Four years later, in Bihar, India,","A village square; a lone figure in saffron walks in with a begging bowl.","he walks, slow push"),
("a young beggar says he is that boy.","Close: he holds out the bowl, then lays a hand on his chest.","he speaks, villagers lean in"),
("The father is rich, and nearly blind.","The father sits in his fine room with a stick; his eyes are clouded.","he turns his head to a sound"),
("If you say he is my son, I will keep him.","The father feels the young man's face with his hand.","he speaks, his hand trembles"),
("But the mother looks for her son's old scar.","Memory: her boy's head with the scar above the ear; her finger touches it.","the finger follows the scar"),
("It isn't there.","The same view of the young man's head: no scar.","the finger stops, draws back"),
("This liar is not my son.","The mother speaks, pointing at him.","she speaks, he looks away"),
("She goes to court.","She walks up to the judge's bench, small in the hall.","she walks, lifts her hand"),
("But he stays, marries, and sells the family's land.","Three pictures: he sits in the family room; wedding garlands; money for a land paper in the fields.","three quick pictures"),
("Both parents die.","Two empty chairs, garlands over them, one lamp.","the flame sinks"),
("One daughter fights on.","The grown daughter lifts the mother's file from the chair.","she lifts it, turns"),
("He refuses a DNA test.","A doctor holds out a swab; he pushes it away.","hand up, head shakes"),
("Police say he is another man.","A policeman holds two photographs side by side.","he taps one, looks up"),
("His lawyers bring a paper: that man is dead.","A lawyer in black lays a sealed paper on the bench.","the paper lands, he points"),
("The paper is fake.","The paper close; the seal smears under a thumb.","the thumb rubs, the ink smears"),
("In 2022, he is found guilty.","The gavel falls; he stands with his head down, older now.","the gavel strikes, his head sinks"),
("It took forty-one years to prove","The daughter at the window with the file, grey now.","she closes the file"),
("what a mother saw at first sight.","The mother's eyes on that first day.","push in on the eyes"),
("And her real son?","The boy's bag hangs on a nail; the lane beyond the door is empty.","the bag sways"),
("Nobody has ever found him.","Dusk road: the small figure of the boy walks away, and fades.","he walks, fades, the road stays"),
]
o="""# Shots

People: ladka (the real son, 16), nakli (the impostor, saffron; nakliBabu in family clothes; nakliBoorha old), maa, baap, beti, judge, wakeel (lawyer), sipahi, doctor, villagers.
Object: the scar above the ear. It is shown on the boy, missing on the impostor.

"""
for i,(v,s,m) in enumerate(S,1): o+=f'### Shot {i:02d} · {s.split(";")[0][:52].rstrip(".")} · join: cut\n**VO:** "{v}"\n**Seen:** {s}\n**Motion:** {m}.\n\n'
open("SHOTS.md","w").write(o)
