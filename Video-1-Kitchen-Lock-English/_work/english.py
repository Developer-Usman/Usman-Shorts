import re
L='''Every single night,
while her old mother-in-law watched,
she locked the kitchen door.
The old woman would knock.
Daughter, please...
I'm so hungry.
But she just hid the key in her fist,
and said nothing.
The whole street whispered,
that girl is a monster.
Then one evening, her husband came home from abroad.
He grabbed a hammer,
and smashed the lock.
First thing tomorrow,
get out of my house!
His wife didn't argue.
She just put the key in his hand.
At midnight, he woke up.
There was a light in the kitchen.
His mother was standing at the burning stove,
the end of her shawl
about to catch fire.
He ran in, and pulled her back.
Tell me, son...
who are you?
That's when he saw his wife's hands.
Both of them, burned.
Your mother eats,
then forgets she ate.
I kept pulling her from the fire.
That's how my hands got burned.
You would have worried, so I stayed quiet.
That lock was never for her.
It was for the fire.
Sometimes, the one
you call cruel
is the one keeping
your family alive.'''.split('\n')
assert len(L)==38
s=open('SHOTS.md',encoding='utf-8').read();it=iter(L)
s=re.sub(r'\*\*VO:\*\* ".*?"',lambda m:'**VO:** "%s"'%next(it),s)
open('SHOTS.md','w',encoding='utf-8').write(s)
print(sum(len(x.split()) for x in L),'words')
