---
type: chapter
book: 1 Samuel 
book_id: 9 
chapter: 25
verses: 44
---
# 1 Samuel 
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
## Chapter 25
[[people/Samuel_2|Samuel]] died; and all Israel gathered themselves together, and lamented him, and buried him in his house at Ramah. [[people/David|David]] arose, and went down to the wilderness of Paran. ^1

There was a man in Maon, whose possessions were in Carmel; and the man was very great, and he had three thousand sheep, and a thousand goats:  and he was shearing his sheep in Carmel. ^2

Now the name of the man was [[people/Nabal|Nabal]]; and the name of his wife [[people/Abigail|Abigail]]; and the woman was of good understanding, and of a beautiful face: but the man was churlish and evil in his doings; and he was of the house of Caleb. ^3

[[people/David|David]] heard in the wilderness that [[people/Nabal|Nabal]] was shearing his sheep. ^4

[[people/David|David]] sent ten young men, and David said to the young men, Go up to Carmel, and go to [[people/Nabal|Nabal]], and greet him in my name: ^5

and thus shall you tell him who lives [in prosperity], Peace be to you, and peace be to your house, and peace be to all that you have. ^6

Now I have heard that you have shearers:  your shepherds have now been with us, and we did them no hurt, neither was there anything missing to them, all the while they were in Carmel. ^7

Ask your young men, and they will tell you:  therefore let the young men find favor in your eyes; for we come in a good day. Please give whatever comes to your hand, to your servants, and to your son [[people/David|David]]. ^8

When [[people/David|David]]'s young men came, they spoke to [[people/Nabal|Nabal]] according to all those words in the name of David, and ceased. ^9

[[people/Nabal|Nabal]] answered [[people/David|David]]'s servants, and said, Who is David? and who is [[people/David|the son of Jesse]]? there are many servants who break away from their masters these days. ^10

Shall I then take my bread, and my water, and my meat that I have killed for my shearers, and give it to men who I don't know where they come from? ^11

So [[people/David|David]]'s young men turned on their way, and went back, and came and told him according to all these words. ^12

[[people/David|David]] said to his men, Gird you on every man his sword. They girded on every man his sword; and David also girded on his sword:  and there went up after David about four hundred men; and two hundred abode by the baggage. ^13

But one of the young men told [[people/Abigail|Abigail]], [[people/Nabal|Nabal]]'s wife, saying, Behold, [[people/David|David]] sent messengers out of the wilderness to Greet our master; and he railed at them. ^14

But the men were very good to us, and we were not hurt, neither missed we anything, as long as we went with them, when we were in the fields: ^15

they were a wall to us both by night and by day, all the while we were with them keeping the sheep. ^16

Now therefore know and consider what you will do; for evil is determined against our master, and against all his house: for he is such a worthless fellow that one can't speak to him. ^17

Then [[people/Abigail|Abigail]] made haste, and took two hundred loaves, and two bottles of wine, and five sheep ready dressed, and five measures of parched grain, and one hundred clusters of raisins, and two hundred cakes of figs, and laid them on donkeys. ^18

She said to her young men, Go on before me; behold, I come after you. But she didn't tell her husband, [[people/Nabal|Nabal]]. ^19

It was so, as she rode on her donkey, and came down by the covert of the mountain, that behold, [[people/David|David]] and his men came down toward her; and she met them. ^20

Now [[people/David|David]] had said, Surely in vain have I kept all that this fellow has in the wilderness, so that nothing was missed of all that pertained to him:  and he has returned me evil for good. ^21

[[people/YHVH|God]] do so to the enemies of [[people/David|David]], and more also, if I leave of all that belongs to him by the morning light so much as one who urinates on a wall.{or, male.} ^22

When [[people/Abigail|Abigail]] saw [[people/David|David]], she hurried, and alighted from her donkey, and fell before David on her face, and bowed herself to the ground. ^23

She fell at his feet, and said, On me, my lord, on me be the iniquity; and please let your handmaid speak in your ears. Hear the words of your handmaid. ^24

Please don't let my lord regard this worthless fellow, even [[people/Nabal|Nabal]]; for as his name is, so is he; Nabal is his name, and folly is with him:  but I your handmaid didn't see the young men of my lord, whom you did send. ^25

Now therefore, my lord, as Yahweh lives, and as your soul lives, seeing Yahweh has withheld you from blood guiltiness, and from avenging yourself with your own hand, now therefore let your enemies, and those who seek evil to my lord, be as [[people/Nabal|Nabal]]. ^26

Now this present which your servant has brought to my lord, let it be given to the young men who follow my lord. ^27

Please forgive the trespass of your handmaid:  for Yahweh will certainly make my lord a sure house, because my lord fights the battles of Yahweh; and evil shall not be found in you all your days. ^28

Though men be risen up to pursue you, and to seek your soul, yet the soul of my lord shall be bound in the bundle of life with Yahweh your God; and the souls of your enemies, them shall he sling out, as from the hollow of a sling. ^29

It shall come to pass, when Yahweh shall have done to my lord according to all the good that he has spoken concerning you, and shall have appointed you prince over Israel, ^30

that this shall be no grief to you, nor offense of heart to my lord, either that you have shed blood without cause, or that my lord has avenged himself.  When Yahweh shall have dealt well with my lord, then remember your handmaid. ^31

[[people/David|David]] said to [[people/Abigail|Abigail]], Blessed be Yahweh, the God of Israel, who sent you this day to meet me: ^32

and blessed be your discretion, and blessed be you, that have kept me this day from blood guiltiness, and from avenging myself with my own hand. ^33

For in very deed, as Yahweh, the God of Israel, lives, who has withheld me from hurting you, except you had hurried and come to meet me, surely there wouldn't have been left to [[people/Nabal|Nabal]] by the morning light so much as one who urinates on a wall.{or, male.} ^34

So [[people/David|David]] received of her hand that which she had brought him: and he said to her, Go up in peace to your house; behold, I have listened to your voice, and have accepted your person. ^35

[[people/Abigail|Abigail]] came to [[people/Nabal|Nabal]]; and behold, he held a feast in his house, like the feast of a king; and Nabal's heart was merry within him, for he was very drunken:  therefore she told him nothing, less or more, until the morning light. ^36

It happened in the morning, when the wine was gone out of [[people/Nabal|Nabal]], that his wife told him these things, and his heart died within him, and he became as a stone. ^37

It happened about ten days after, that Yahweh struck [[people/Nabal|Nabal]], so that he died. ^38

When [[people/David|David]] heard that [[people/Nabal|Nabal]] was dead, he said, Blessed be Yahweh, who has pleaded the cause of my reproach from the hand of Nabal, and has kept back his servant from evil: and the evil-doing of Nabal has Yahweh returned on his own head. David sent and spoke concerning [[people/Abigail|Abigail]], to take her to him as wife. ^39

When the servants of [[people/David|David]] were come to [[people/Abigail|Abigail]] to Carmel, they spoke to her, saying, David has sent us to you, to take you to him as wife. ^40

She arose, and bowed herself with her face to the earth, and said, Behold, your handmaid is a servant to wash the feet of the servants of my lord. ^41

[[people/Abigail|Abigail]] hurried, and arose, and rode on a donkey, with five ladies of hers who followed her; and she went after the messengers of [[people/David|David]], and became his wife. ^42

[[people/David|David]] also took [[people/Ahinoam_2|Ahinoam]] of Jezreel; and they became both of them his wives. ^43

Now [[people/Saul|Saul]] had given [[people/Michal|Michal]] his daughter, [[people/David|David]]'s wife, to [[people/Palti_2|Palti]] the son of [[people/Laish|Laish]], who was of Gallim. ^44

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