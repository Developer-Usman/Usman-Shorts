import json,re
T="اماں .16 .48 کھانا .56 .88 کھا .96 1.12 کر 1.2 1.44 بھول 1.48 1.76 جاتی 1.84 2.2 ہیں۔ 2.24 2.8 انہیں 2.88 3.12 آگ 3.2 3.36 سے 3.44 3.56 بچاتے، 3.6 4.347 میرے 4.48 4.8 ہاتھ 4.88 5.16 جلے۔ 5.2 6 آپ 6.08 6.2 پریشان 6.24 6.8 ہوتے، 6.84 7.52 اس 7.6 7.76 لیے 7.84 8 چپ 8.08 8.24 رہی۔ 8.32 9 تالا 9.04 9.44 اماں 9.56 9.76 پر 9.84 10 نہیں، 10.04 10.68 آگ 10.72 10.96 پر 11 11.2 تھا۔ 11.24 11.68".split()
json.dump({"words":[{"text":T[i],"type":"word","start":float(T[i+1]),"end":float(T[i+2])} for i in range(0,len(T),3)]},open('voice/10.json','w'),ensure_ascii=False)
s=open('_work/tight.py').read().replace('range(1,10)','[10]').replace('START={"02":1.30,"06":1.14}','START={}')
open('_work/tight10.py','w').write(s)
v=json.load(open('voice.json'));p=v['parts'];p[3]['tempo']=0.95
p[7].update(file='voice/10t.wav',words='voice/10t.json')
json.dump(v,open('voice.json','w'),indent=1)
s=open('_work/shots.py').read()
s=s.replace('("اماں سب بھول جاتی ہیں۔","The wife speaks","cut")','("اماں کھانا کھا کر بھول جاتی ہیں۔","Memory, day: she feeds Amma, who is smiling","flow"),\n("انہیں آگ سے بچاتے، میرے ہاتھ جلے۔","Memory: her bare hands pull the burning shawl away from the fire","cut"),\n("آپ پریشان ہوتے، اس لیے چپ رہی۔","The wife speaks, one tear","flow")')
s=s.replace('He points to the door, she stands still','He points her out of the open door, she stands still').replace('Morning: she feeds Amma, he hangs the lock back on the door','Morning: she feeds Amma, he hangs a new lock on the door')
open('_work/shots.py','w').write(s)
