from PIL import Image
W=Image.new('RGB',(9*220,918))
for i in range(6):W.paste(Image.open(f'/tmp/tb_us_{i}.png').convert('RGB').resize((220,459)),(i*220,0));W.paste(Image.open(f'/tmp/tb_de_{i}.png').convert('RGB').resize((220,459)),(i*220,459))
for i in range(6):W.paste(Image.open(f'/tmp/lk_us_{(6,7,9,10,11,12)[i]}.png').convert('RGB').resize((220,459)),((6+i%3)*220,i//3*459))
W.save('/tmp/lk1.png')
