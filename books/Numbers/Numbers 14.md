---
type: chapter
book: Numbers 
book_id: 4 
chapter: 14
verses: 45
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
## Chapter 14
All the congregation lifted up their voice, and cried; and the people wept that night. ^1

All the children of [[people/Jacob|Israel]] murmured against [[people/Moses|Moses]] and against [[people/Aaron|Aaron]]: and the whole congregation said to them, Would that we had died in the land of Egypt! or would that we had died in this wilderness! ^2

Why does Yahweh bring us to this land, to fall by the sword? Our wives and our little ones will be a prey:  wouldn't it be better for us to return into Egypt? ^3

They said one to another, Let us make a captain, and let us return into Egypt. ^4

Then [[people/Moses|Moses]] and [[people/Aaron|Aaron]] fell on their faces before all the assembly of the congregation of the children of [[people/Jacob|Israel]]. ^5

[[people/Joshua|Joshua]] the son of [[people/Nun|Nun]] and [[people/Caleb|Caleb]] the son of [[people/Jephunneh|Jephunneh]], who were of those who spied out the land, tore their clothes: ^6

and they spoke to all the congregation of the children of [[people/Jacob|Israel]], saying, The land, which we passed through to spy it out, is an exceeding good land. ^7

If Yahweh delight in us, then he will bring us into this land, and give it to us; a land which flows with milk and honey. ^8

Only don't rebel against Yahweh, neither fear the people of the land; for they are bread for us:  their defense is removed from over them, and Yahweh is with us: don't fear them. ^9

But all the congregation bade stone them with stones. The glory of Yahweh appeared in the tent of meeting to all the children of [[people/Jacob|Israel]]. ^10

Yahweh said to [[people/Moses|Moses]], How long will this people despise me? and how long will they not believe in me, for all the signs which I have worked among them? ^11

I will strike them with the pestilence, and disinherit them, and will make of you a nation greater and mightier than they. ^12

[[people/Moses|Moses]] said to Yahweh, Then the Egyptians will hear it; for you brought up this people in your might from among them; ^13

and they will tell it to the inhabitants of this land. They have heard that you Yahweh are in the midst of this people; for you Yahweh are seen face to face, and your cloud stands over them, and you go before them, in a pillar of cloud by day, and in a pillar of fire by night. ^14

Now if you shall kill this people as one man, then the nations which have heard the fame of you will speak, saying, ^15

Because Yahweh was not able to bring this people into the land which he swore to them, therefore he has slain them in the wilderness. ^16

Now please let the power of the Lord be great, according as you have spoken, saying, ^17

Yahweh is slow to anger, and abundant in loving kindness, forgiving iniquity and disobedience; and that will by no means clear [the guilty], visiting the iniquity of the fathers on the children, on the third and on the fourth generation. ^18

Pardon, Please, the iniquity of this people according to the greatness of your loving kindness, and according as you have forgiven this people, from Egypt even until now. ^19

Yahweh said, I have pardoned according to your word: ^20

but in very deed, as I live, and as all the earth shall be filled with the glory of Yahweh; ^21

because all those men who have seen my glory, and my signs, which I worked in Egypt and in the wilderness, yet have tempted me these ten times, and have not listened to my voice; ^22

surely they shall not see the land which I swore to their fathers, neither shall any of those who despised me see it: ^23

but my servant Caleb, because he had another spirit with him, and has followed me fully, him will I bring into the land into which he went; and his seed shall possess it. ^24

Now the Amalekite and the Canaanite dwell in the valley: tomorrow turn you, and get you into the wilderness by the way to the Red Sea{or, Sea of Reeds}. ^25

Yahweh spoke to [[people/Moses|Moses]] and to [[people/Aaron|Aaron]], saying, ^26

How long [shall I bear] with this evil congregation, that murmur against me?  I have heard the murmurings of the children of [[people/Jacob|Israel]], which they murmur against me. ^27

Tell them, As I live, says Yahweh, surely as you have spoken in my ears, so will I do to you: ^28

your dead bodies shall fall in this wilderness; and all who were numbered of you, according to your whole number, from twenty years old and upward, who have murmured against me, ^29

surely you shall not come into the land, concerning which I swore that I would make you dwell therein, save [[people/Caleb|Caleb]] the son of [[people/Jephunneh|Jephunneh]], and [[people/Joshua|Joshua]] the son of [[people/Nun|Nun]]. ^30

But your little ones, that you said should be a prey, them will I bring in, and they shall know the land which you have rejected. ^31

But as for you, your dead bodies shall fall in this wilderness. ^32

Your children shall be wanderers in the wilderness forty years, and shall bear your prostitution, until your dead bodies be consumed in the wilderness. ^33

After the number of the days in which you spied out the land, even forty days, for every day a year, shall you bear your iniquities, even forty years, and you shall know my alienation. ^34

I, Yahweh, have spoken, surely this will I do to all this evil congregation, who are gathered together against me: in this wilderness they shall be consumed, and there they shall die. ^35

The men, whom [[people/Moses|Moses]] sent to spy out the land, who returned, and made all the congregation to murmur against him, by bringing up an evil report against the land, ^36

even those men who did bring up an evil report of the land, died by the plague before Yahweh. ^37

But [[people/Joshua|Joshua]] the son of [[people/Nun|Nun]], and [[people/Caleb|Caleb]] the son of [[people/Jephunneh|Jephunneh]], remained alive of those men who went to spy out the land. ^38

[[people/Moses|Moses]] told these words to all the children of [[people/Jacob|Israel]]: and the people mourned greatly. ^39

They rose up early in the morning, and got them up to the top of the mountain, saying, Behold, we are here, and will go up to the place which Yahweh has promised: for we have sinned. ^40

[[people/Moses|Moses]] said, Why now do you disobey the commandment of Yahweh, seeing it shall not prosper? ^41

Don't go up, for Yahweh isn't among you; that you not be struck down before your enemies. ^42

For there the Amalekite and the Canaanite are before you, and you shall fall by the sword:  because you are turned back from following Yahweh, therefore Yahweh will not be with you. ^43

But they presumed to go up to the top of the mountain: nevertheless the ark of the covenant of Yahweh, and [[people/Moses|Moses]], didn't depart out of the camp. ^44

Then the Amalekite came down, and the Canaanite who lived in that mountain, and struck them and beat them down, even to Hormah. ^45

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