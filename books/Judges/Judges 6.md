---
type: chapter
book: Judges 
book_id: 7 
chapter: 6
verses: 40
---
# Judges 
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
## Chapter 6
The children of [[people/Jacob|Israel]] did that which was evil in the sight of Yahweh:  and Yahweh delivered them into the hand of Midian seven years. ^1

The hand of Midian prevailed against [[people/Jacob|Israel]]; and because of Midian the children of Israel made them the dens which are in the mountains, and the caves, and the strongholds. ^2

So it was, when Israel had sown, that the Midianites came up, and the Amalekites, and the children of the east; they came up against them; ^3

and they encamped against them, and destroyed the increase of the earth, until you come to Gaza, and left no sustenance in Israel, neither sheep, nor ox, nor donkey. ^4

For they came up with their livestock and their tents; they came in as locusts for multitude; both they and their camels were without number:  and they came into the land to destroy it. ^5

[[people/Jacob|Israel]] was brought very low because of Midian; and the children of Israel cried to Yahweh. ^6

It happened, when the children of [[people/Jacob|Israel]] cried to Yahweh because of Midian, ^7

that Yahweh sent a prophet to the children of [[people/Jacob|Israel]]: and he said to them, Thus says Yahweh, the God of Israel, I brought you up from Egypt, and brought you forth out of the house of bondage; ^8

and I delivered you out of the hand of the Egyptians, and out of the hand of all who oppressed you, and drove them out from before you, and gave you their land; ^9

and I said to you, I am Yahweh your God; you shall not fear the gods of the Amorites, in whose land you dwell. But you have not listened to my voice. ^10

The angel of Yahweh came, and sat under the oak which was in Ophrah, that pertained to [[people/Joash|Joash]] the Abiezrite: and his son [[people/Gideon|Gideon]] was beating out wheat in the winepress, to hide it from the Midianites. ^11

The angel of Yahweh appeared to him, and said to him, Yahweh is with you, you mighty man of valor. ^12

[[people/Gideon|Gideon]] said to him, Oh, my lord, if Yahweh is with us, why then has all this happened to us? and where are all his wondrous works which our fathers told us of, saying, Did not Yahweh bring us up from Egypt? but now Yahweh has cast us off, and delivered us into the hand of Midian. ^13

Yahweh looked at him, and said, Go in this your might, and save Israel from the hand of Midian:  have not I sent you? ^14

He said to him, Oh, Lord, with which shall I save Israel? behold, my family is the poorest in Manasseh, and I am the least in my father's house. ^15

Yahweh said to him, Surely I will be with you, and you shall strike the Midianites as one man. ^16

He said to him, If now I have found favor in your sight, then show me a sign that it is you who talk with me. ^17

Please don't go away, until I come to you, and bring out my present, and lay it before you.  He said, I will wait until you come again. ^18

[[people/Gideon|Gideon]] went in, and made ready a kid, and unleavened cakes of an ephah of meal:  the flesh he put in a basket, and he put the broth in a pot, and brought it out to him under the oak, and presented it. ^19

The angel of God said to him, Take the flesh and the unleavened cakes, and lay them on this rock, and pour out the broth. He did so. ^20

Then the angel of Yahweh put forth the end of the staff that was in his hand, and touched the flesh and the unleavened cakes; and there went up fire out of the rock, and consumed the flesh and the unleavened cakes; and the angel of Yahweh departed out of his sight. ^21

[[people/Gideon|Gideon]] saw that he was the angel of Yahweh; and Gideon said, Alas, Lord Yahweh! because I have seen the angel of Yahweh face to face. ^22

Yahweh said to him, Peace be to you; don't be afraid: you shall not die. ^23

Then [[people/Gideon|Gideon]] built an altar there to Yahweh, and called it Yahweh is Peace{or, Yahweh Shalom}: to this day it is still in Ophrah of the Abiezrites. ^24

It happened the same night, that Yahweh said to him, Take your father's bull, even the second bull seven years old, and throw down the altar of Baal that your father has, and cut down the Asherah that is by it; ^25

and build an altar to Yahweh your God on the top of this stronghold, in the orderly manner, and take the second bull, and offer a burnt offering with the wood of the Asherah which you shall cut down. ^26

Then [[people/Gideon|Gideon]] took ten men of his servants, and did as Yahweh had spoken to him:  and it happened, because he feared his father's household and the men of the city, so that he could not do it by day, that he did it by night. ^27

When the men of the city arose early in the morning, behold, the altar of Baal was broken down, and the Asherah was cut down that was by it, and the second bull was offered on the altar that was built. ^28

They said one to another, Who has done this thing? When they inquired and asked, they said, [[people/Gideon|Gideon]] the son of [[people/Joash|Joash]] has done this thing. ^29

Then the men of the city said to [[people/Joash|Joash]], Bring out your son, that he may die, because he has broken down the altar of Baal, and because he has cut down the Asherah that was by it. ^30

[[people/Joash|Joash]] said to all who stood against him, Will you contend for Baal?  Or will you save him? he who will contend for him, let him be put to death while [it is yet] morning: if he be a god, let him contend for himself, because one has broken down his altar. ^31

Therefore on that day he named him [[people/Gideon|Jerubbaal]], saying, Let Baal contend against him, because he has broken down his altar. ^32

Then all the Midianites and the Amalekites and the children of the east assembled themselves together; and they passed over, and encamped in the valley of Jezreel. ^33

But the Spirit of Yahweh came on [[people/Gideon|Gideon]]; and he blew a trumpet; and Abiezer was gathered together after him. ^34

He sent messengers throughout all Manasseh; and they also were gathered together after him:  and he sent messengers to Asher, and to Zebulun, and to Naphtali; and they came up to meet them. ^35

[[people/Gideon|Gideon]] said to [[people/YHVH|God]], If you will save Israel by my hand, as you have spoken, ^36

behold, I will put a fleece of wool on the threshing floor; if there be dew on the fleece only, and it be dry on all the ground, then shall I know that you will save Israel by my hand, as you have spoken. ^37

It was so; for he rose up early on the next day, and pressed the fleece together, and wrung the dew out of the fleece, a bowl full of water. ^38

[[people/Gideon|Gideon]] said to [[people/YHVH|God]], Don't let your anger be kindled against me, and I will speak but this once:  Please let me make a trial just this once with the fleece; let it now be dry only on the fleece, and on all the ground let there be dew. ^39

[[people/YHVH|God]] did so that night:  for it was dry on the fleece only, and there was dew on all the ground. ^40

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