from PIL import Image
a=Image.open("_audit/sheet1.png");w,h=a.size;b=Image.open("_audit/sheet3.png")
c=Image.new("RGB",(w,h//2));c.paste(a.crop((0,h*3//4,w,h)),(0,0));c.paste(b.crop((0,b.size[1]//4,w,b.size[1]//2)),(0,h//4));c.save("_work/two.jpg")
