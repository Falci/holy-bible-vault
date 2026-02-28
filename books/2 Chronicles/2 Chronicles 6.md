---
type: chapter
book: 2 Chronicles 
book_id: 14 
chapter: 6
verses: 42
---
# 2 Chronicles 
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
Then spoke [[people/Solomon|Solomon]], Yahweh has said that he would dwell in the thick darkness. ^1

But I have built you a house of habitation, and a place for you to dwell in forever. ^2

The king turned his face, and blessed all the assembly of Israel: and all the assembly of Israel stood. ^3

He said, Blessed be Yahweh, the God of Israel, who spoke with his mouth to [[people/David|David]] my father, and has with his hands fulfilled it, saying, ^4

Since the day that I brought forth my people out of the land of Egypt, I chose no city out of all the tribes of Israel to build a house in, that my name might be there; neither chose I any man to be prince over my people Israel: ^5

but I have chosen Jerusalem, that my name might be there; and have chosen [[people/David|David]] to be over my people Israel. ^6

Now it was in the heart of [[people/David|David]] my father to build a house for the name of Yahweh, the God of Israel. ^7

But Yahweh said to [[people/David|David]] my father, Whereas it was in your heart to build a house for my name, you did well that it was in your heart: ^8

nevertheless you shall not build the house; but your son who shall come forth out of your body, he shall build the house for my name. ^9

Yahweh has performed his word that he spoke; for I am risen up in the room of [[people/David|David]] my father, and sit on the throne of Israel, as Yahweh promised, and have built the house for the name of Yahweh, the God of Israel. ^10

There have I set the ark, in which is the covenant of Yahweh, which he made with the children of Israel. ^11

He stood before the altar of Yahweh in the presence of all the assembly of Israel, and spread forth his hands ^12

(for [[people/Solomon|Solomon]] had made a bronze scaffold, five cubits long, and five cubits broad, and three cubits high, and had set it in the midst of the court; and on it he stood, and kneeled down on his knees before all the assembly of Israel, and spread forth his hands toward heaven;) ^13

and he said, Yahweh, the God of Israel, there is no God like you, in heaven, or on earth; who keep covenant and loving kindness with your servants, who walk before you with all their heart; ^14

who have kept with your servant [[people/David|David]] my father that which you did promise him:  yes, you spoke with your mouth, and have fulfilled it with your hand, as it is this day. ^15

Now therefore, Yahweh, the God of Israel, keep with your servant [[people/David|David]] my father that which you have promised him, saying, There shall not fail you a man in my sight to sit on the throne of Israel, if only your children take heed to their way, to walk in my law as you have walked before me. ^16

Now therefore, Yahweh, the God of Israel, let your word be verified, which you spoke to your servant [[people/David|David]]. ^17

But will [[people/YHVH|God]] indeed dwell with men on the earth? Behold, heaven and the heaven of heavens can't contain you; how much less this house which I have built! ^18

Yet have you respect to the prayer of your servant, and to his supplication, Yahweh my God, to listen to the cry and to the prayer which your servant prays before you; ^19

that your eyes may be open toward this house day and night, even toward the place where you have said that you would put your name; to listen to the prayer which your servant shall pray toward this place. ^20

Listen to the petitions of your servant, and of your people Israel, when they shall pray toward this place: yes, hear from your dwelling place, even from heaven; and when you hear, forgive. ^21

If a man sin against his neighbor, and an oath is laid on him to cause him to swear, and he comes and swears before your altar in this house; ^22

then hear from heaven, and do, and judge your servants, bringing retribution to the wicked, to bring his way on his own head; and justifying the righteous, to give him according to his righteousness. ^23

If your people Israel be struck down before the enemy, because they have sinned against you, and shall turn again and confess your name, and pray and make supplication before you in this house; ^24

then hear from heaven, and forgive the sin of your people Israel, and bring them again to the land which you gave to them and to their fathers. ^25

When the sky is shut up, and there is no rain, because they have sinned against you; if they pray toward this place, and confess your name, and turn from their sin, when you do afflict them: ^26

then hear in heaven, and forgive the sin of your servants, and of your people Israel, when you teach them the good way in which they should walk; and send rain on your land, which you have given to your people for an inheritance. ^27

If there be in the land famine, if there be pestilence, if there is blight or mildew, locust or caterpillar; if their enemies besiege them in the land of their cities; whatever plague or whatever sickness there be; ^28

whatever prayer and supplication be made by any man, or by all your people Israel, who shall know every man his own plague and his own sorrow, and shall spread forth his hands toward this house: ^29

then hear from heaven, your dwelling place and forgive, and render to every man according to all his ways, whose heart you know; (for you, even you only, know the hearts of the children of men;) ^30

that they may fear you, to walk in your ways, so long as they live in the land which you gave to our fathers. ^31

Moreover concerning the foreigner, who is not of your people Israel, when he shall come from a far country for your great name's sake, and your mighty hand, and your outstretched arm; when they shall come and pray toward this house: ^32

then hear from heaven, even from your dwelling place, and do according to all that the foreigner calls to you for; that all the peoples of the earth may know your name, and fear you, as does your people Israel, and that they may know that this house which I have built is called by your name. ^33

If your people go out to battle against their enemies, by whatever way you shall send them, and they pray to you toward this city which you have chosen, and the house which I have built for your name; ^34

then hear from heaven their prayer and their supplication, and maintain their cause. ^35

If they sin against you (for there is no man who doesn't sin), and you are angry with them, and deliver them to the enemy, so that they carry them away captive to a land far off or near; ^36

yet if they shall repent themselves in the land where they are carried captive, and turn again, and make supplication to you in the land of their captivity, saying, We have sinned, we have done perversely, and have dealt wickedly; ^37

if they return to you with all their heart and with all their soul in the land of their captivity, where they have carried them captive, and pray toward their land, which you gave to their fathers, and the city which you have chosen, and toward the house which I have built for your name: ^38

then hear from heaven, even from your dwelling place, their prayer and their petitions, and maintain their cause, and forgive your people who have sinned against you. ^39

Now, my [[people/YHVH|God]], let, I beg you, your eyes be open, and let your ears be attentive, to the prayer that is made in this place. ^40

Now therefore arise, Yahweh God, into your resting place, you, and the ark of your strength:  let your priests, Yahweh God, be clothed with salvation, and let your saints rejoice in goodness. ^41

Yahweh God, don't turn away the face of your anointed: remember [your] loving kindnesses to David your servant. ^42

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