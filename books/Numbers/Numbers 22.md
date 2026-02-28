---
type: chapter
book: Numbers 
book_id: 4 
chapter: 22
verses: 41
---
# Numbers 
---
```dataviewjs  
const page = dv.current();  
  
// All canon chapters sorted globally  
const chapters = dv.pages('"books"')  
.where(p => p.type === "chapter" && p.book === page.book)  
.sort(p => [p.chapter]);  
  
// Find current index  
const idx = chapters.findIndex(p => p.file.path === page.file.path);  
  
let prev = idx > 0 ? chapters[idx - 1] : null;  
let next = idx < chapters.length - 1 ? chapters[idx + 1] : null;  
  
// Book MOC  
const book = dv.pages('"books"')  
.where(p => p.type === "book" && p.name === page.book)  
.first();  
  
let nav = [];  
  
if (prev) nav.push(dv.fileLink(prev.file.path, false, "← Previous Chapter"));  
if (book) nav.push(dv.fileLink(book.file.path, false, page.book));  
if (next) nav.push(dv.fileLink(next.file.path, false, "Next Chapter →"));  
  
dv.paragraph(nav.join(" | "));
```
---
## Chapter 22
The children of [[people/Jacob|Israel]] traveled, and encamped in the plains of Moab beyond the Jordan at Jericho. ^1

[[people/Balak|Balak]] the son of [[people/Zippor|Zippor]] saw all that Israel had done to the Amorites. ^2

Moab was sore afraid of the people, because they were many: and Moab was distressed because of the children of [[people/Jacob|Israel]]. ^3

Moab said to the elders of Midian, Now will this multitude lick up all that is round about us, as the ox licks up the grass of the field.  [[people/Balak|Balak]] the son of [[people/Zippor|Zippor]] was king of Moab at that time. ^4

He sent messengers to [[people/Balaam|Balaam]] the son of [[people/Beor_2|Beor]], to Pethor, which is by the River, to the land of the children of his people, to call him, saying, Behold, there is a people come out from Egypt:  behold, they cover the surface of the earth, and they abide over against me. ^5

Please come now therefore curse me this people; for they are too mighty for me:  peradventure I shall prevail, that we may strike them, and that I may drive them out of the land; for I know that he whom you bless is blessed, and he whom you curse is cursed. ^6

The elders of Moab and the elders of Midian departed with the rewards of divination in their hand; and they came to [[people/Balaam|Balaam]], and spoke to him the words of [[people/Balak|Balak]]. ^7

He said to them, Lodge here this night, and I will bring you word again, as Yahweh shall speak to me:  and the princes of Moab abode with [[people/Balaam|Balaam]]. ^8

[[people/YHVH|God]] came to [[people/Balaam|Balaam]], and said, What men are these with you? ^9

[[people/Balaam|Balaam]] said to [[people/YHVH|God]], [[people/Balak|Balak]] the son of [[people/Zippor|Zippor]], king of Moab, has sent to me, [saying], ^10

Behold, the people that is come out of Egypt, it covers the surface of the earth:  now, come curse me them; peradventure I shall be able to fight against them, and shall drive them out. ^11

[[people/YHVH|God]] said to [[people/Balaam|Balaam]], You shall not go with them; you shall not curse the people; for they are blessed. ^12

[[people/Balaam|Balaam]] rose up in the morning, and said to the princes of [[people/Balak|Balak]], Get you into your land; for Yahweh refuses to give me leave to go with you. ^13

The princes of Moab rose up, and they went to [[people/Balak|Balak]], and said, [[people/Balaam|Balaam]] refuses to come with us. ^14

[[people/Balak|Balak]] sent yet again princes, more, and more honorable than they. ^15

They came to [[people/Balaam|Balaam]], and said to him, Thus says [[people/Balak|Balak]] the son of [[people/Zippor|Zippor]], Please let nothing hinder you from coming to me: ^16

for I will promote you to very great honor, and whatever you say to me I will do.  Please come therefore, and curse this people for me. ^17

[[people/Balaam|Balaam]] answered the servants of [[people/Balak|Balak]], If Balak would give me his house full of silver and gold, I can't go beyond the word of Yahweh my God, to do less or more. ^18

Now therefore, please wait also here this night, that I may know what Yahweh will speak to me more. ^19

[[people/YHVH|God]] came to [[people/Balaam|Balaam]] at night, and said to him, If the men are come to call you, rise up, go with them; but only the word which I speak to you, that shall you do. ^20

[[people/Balaam|Balaam]] rose up in the morning, and saddled his donkey, and went with the princes of Moab. ^21

[[people/YHVH|God]]'s anger was kindled because he went; and the angel of Yahweh placed himself in the way for an adversary against him. Now he was riding on his donkey, and his two servants were with him. ^22

The donkey saw the angel of Yahweh standing in the way, with his sword drawn in his hand; and the donkey turned aside out of the way, and went into the field: and [[people/Balaam|Balaam]] struck the donkey, to turn her into the way. ^23

Then the angel of Yahweh stood in a narrow path between the vineyards, a wall being on this side, and a wall on that side. ^24

The donkey saw the angel of Yahweh, and she thrust herself to the wall, and crushed [[people/Balaam|Balaam]]'s foot against the wall: and he struck her again. ^25

The angel of Yahweh went further, and stood in a narrow place, where was no way to turn either to the right hand or to the left. ^26

The donkey saw the angel of Yahweh, and she lay down under [[people/Balaam|Balaam]]: and Balaam's anger was kindled, and he struck the donkey with his staff. ^27

Yahweh opened the mouth of the donkey, and she said to [[people/Balaam|Balaam]], What have I done to you, that you have struck me these three times? ^28

[[people/Balaam|Balaam]] said to the donkey, Because you have mocked me, I would there were a sword in my hand, for now I had killed you. ^29

The donkey said to [[people/Balaam|Balaam]], Am I not your donkey, on which you have ridden all your life long to this day? was I ever wont to do so to you? and he said, No. ^30

Then Yahweh opened the eyes of [[people/Balaam|Balaam]], and he saw the angel of Yahweh standing in the way, with his sword drawn in his hand; and he bowed his head, and fell on his face. ^31

The angel of Yahweh said to him, Why have you struck your donkey these three times? behold, I am come forth for an adversary, because your way is perverse before me: ^32

and the donkey saw me, and turned aside before me these three times: unless she had turned aside from me, surely now I had even slain you, and saved her alive. ^33

[[people/Balaam|Balaam]] said to the angel of Yahweh, I have sinned; for I didn't know that you stood in the way against me: now therefore, if it displease you, I will get me back again. ^34

The angel of Yahweh said to [[people/Balaam|Balaam]], Go with the men; but only the word that I shall speak to you, that you shall speak. So Balaam went with the princes of Balak. ^35

When [[people/Balak|Balak]] heard that [[people/Balaam|Balaam]] was come, he went out to meet him to the City of Moab, which is on the border of the Arnon, which is in the utmost part of the border. ^36

[[people/Balak|Balak]] said to [[people/Balaam|Balaam]], Didn't I earnestly send to you to call you? why didn't you come to me? am I not able indeed to promote you to honor? ^37

[[people/Balaam|Balaam]] said to [[people/Balak|Balak]], Behold, I have come to you: have I now any power at all to speak anything? the word that [[people/YHVH|God]] puts in my mouth, that shall I speak. ^38

[[people/Balaam|Balaam]] went with [[people/Balak|Balak]], and they came to Kiriath Huzoth. ^39

[[people/Balak|Balak]] sacrificed oxen and sheep, and sent to [[people/Balaam|Balaam]], and to the princes who were with him. ^40

It happened in the morning, that [[people/Balak|Balak]] took [[people/Balaam|Balaam]], and brought him up into the high places of Baal; and he saw from there the utmost part of the people. ^41

---
```dataviewjs  
const page = dv.current();  
  
// All canon chapters sorted globally  
const chapters = dv.pages('"books"')  
.where(p => p.type === "chapter" && p.book === page.book)  
.sort(p => [p.chapter]);  
  
// Find current index  
const idx = chapters.findIndex(p => p.file.path === page.file.path);  
  
let prev = idx > 0 ? chapters[idx - 1] : null;  
let next = idx < chapters.length - 1 ? chapters[idx + 1] : null;  
  
// Book MOC  
const book = dv.pages('"books"')  
.where(p => p.type === "book" && p.name === page.book)  
.first();  
  
let nav = [];  
  
if (prev) nav.push(dv.fileLink(prev.file.path, false, "← Previous Chapter"));  
if (book) nav.push(dv.fileLink(book.file.path, false, page.book));  
if (next) nav.push(dv.fileLink(next.file.path, false, "Next Chapter →"));  
  
dv.paragraph(nav.join(" | "));
```