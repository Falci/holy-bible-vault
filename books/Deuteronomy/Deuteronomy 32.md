---
type: chapter
book: Deuteronomy 
book_id: 5 
chapter: 32
verses: 52
---
# Deuteronomy 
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
## Chapter 32
Give ear, you heavens, and I will speak.  Let the earth hear the words of my mouth. ^1

My doctrine shall drop as the rain.  My speech shall condense as the dew, as the small rain on the tender grass, as the showers on the herb. ^2

For I will proclaim the name of Yahweh.  Ascribe greatness to our [[people/YHVH|God]]! ^3

[[people/YHVH|The Rock]], his work is perfect, for all his ways are justice: a [[people/YHVH|God]] of faithfulness and without iniquity, just and right is he. ^4

They have dealt corruptly with him, [they are] not his children, [it is] their blemish.  [They are] a perverse and crooked generation. ^5

Do you thus requite Yahweh, foolish people and unwise? Isn't he your father who has bought you?  He has made you, and established you. ^6

Remember the days of old.  Consider the years of many generations. Ask your father, and he will show you; your elders, and they will tell you. ^7

When [[people/YHVH|the Most High]] gave to the nations their inheritance, when he separated the children of men, he set the bounds of the peoples according to the number of the children of Israel. ^8

For Yahweh's portion is his people.  [[people/Jacob|Jacob]] is the lot of his inheritance. ^9

He found him in a desert land, in the waste howling wilderness. He surrounded him.  He cared for him.  He kept him as the apple of his eye. ^10

As an eagle that stirs up her nest, that flutters over her young, he spread abroad his wings, he took them, he bore them on his feathers. ^11

Yahweh alone led him.  There was no foreign god with him. ^12

He made him ride on the high places of the earth. He ate the increase of the field.  He caused him to suck honey out of the rock, oil out of the flinty rock; ^13

Butter of the herd, and milk of the flock, with fat of lambs, rams of the breed of Bashan, and goats, with the finest of the wheat. Of the blood of the grape you drank wine. ^14

But Jeshurun grew fat, and kicked.  You have grown fat. You have grown thick.  You have become sleek. Then he forsook [[people/YHVH|God]] who made him, and lightly esteemed the Rock of his salvation. ^15

They moved him to jealousy with strange [gods]. They provoked him to anger with abominations. ^16

They sacrificed to demons, [which were] no [[people/YHVH|God]], to gods that they didn't know, to new [gods] that came up of late, which your fathers didn't dread. ^17

Of the Rock who became your father, you are unmindful, and have forgotten [[people/YHVH|God]] who gave you birth. ^18

Yahweh saw [it], and abhorred [them], because of the provocation of his sons and his daughters. ^19

He said, I will hide my face from them.  I will see what their end shall be; for they are a very perverse generation, children in whom is no faithfulness. ^20

They have moved me to jealousy with that which is not [[people/YHVH|God]]. They have provoked me to anger with their vanities. I will move them to jealousy with those who are not a people. I will provoke them to anger with a foolish nation. ^21

For a fire is kindled in my anger, Burns to the lowest Sheol, Devours the earth with its increase, and sets the foundations of the mountains on fire. ^22

I will heap evils on them.  I will spend my arrows on them. ^23

[They shall be] wasted with hunger, and devoured with burning heat and bitter destruction.  I will send the teeth of animals on them, With the poison of crawling things of the dust. ^24

Outside the sword shall bereave, and in the chambers, terror; on both young man and virgin, The suckling with the gray-haired man. ^25

I said, I would scatter them afar.  I would make the memory of them to cease from among men; ^26

were it not that I feared the provocation of the enemy, lest their adversaries should judge wrongly, lest they should say, Our hand is exalted, Yahweh has not done all this. ^27

For they are a nation void of counsel.  There is no understanding in them. ^28

Oh that they were wise, that they understood this, that they would consider their latter end! ^29

How could one chase a thousand, and two put ten thousand to flight, unless their Rock had sold them, and Yahweh had delivered them up? ^30

For their rock is not as our Rock, even our enemies themselves being judges. ^31

For their vine is of the vine of Sodom, of the fields of Gomorrah. Their grapes are grapes of gall, Their clusters are bitter. ^32

Their wine is the poison of serpents, The cruel venom of asps. ^33

Isn't this laid up in store with me, sealed up among my treasures? ^34

Vengeance is mine, and recompense, at the time when their foot slides; for the day of their calamity is at hand. The things that are to come on them shall make haste. ^35

For Yahweh will judge his people, and have compassion on his servants, when he sees that [their] power is gone, There is none [remaining], shut up or left at large. ^36

He will say, Where are their gods, The rock in which they took refuge; ^37

Which ate the fat of their sacrifices, And drank the wine of their drink offering?  Let them rise up and help you! Let them be your protection. ^38

See now that I, even I, am he, There is no god with me. I kill, and I make alive.  I wound, and I heal. There is no one who can deliver out of my hand. ^39

For I lift up my hand to heaven, And say, As I live forever, ^40

if I whet my glittering sword, My hand take hold on judgment; I will render vengeance to my adversaries, and will recompense those who hate me. ^41

I will make my arrows drunk with blood.  My sword shall devour flesh with the blood of the slain and the captives, from the head of the leaders of the enemy. ^42

Rejoice, you nations, [with] his people, for he will avenge the blood of his servants.  He will render vengeance to his adversaries, And will make expiation for his land, for his people. ^43

[[people/Moses|Moses]] came and spoke all the words of this song in the ears of the people, he and [[people/Joshua|Joshua]] the son of [[people/Nun|Nun]]. ^44

[[people/Moses|Moses]] made an end of speaking all these words to all Israel; ^45

He said to them, Set your heart to all the words which I testify to you this day, which you shall command your children to observe to do, [even] all the words of this law. ^46

For it is no vain thing for you; because it is your life, and through this thing you shall prolong your days in the land, where you go over the Jordan to possess it. ^47

Yahweh spoke to [[people/Moses|Moses]] that same day, saying, ^48

Go up into this mountain of Abarim, to Mount Nebo, which is in the land of Moab, that is over against Jericho; and see the land of Canaan, which I give to the children of [[people/Jacob|Israel]] for a possession; ^49

and die on the mountain where you go up, and be gathered to your people, as [[people/Aaron|Aaron]] your brother died on Mount Hor, and was gathered to his people: ^50

because you trespassed against me in the midst of the children of [[people/Jacob|Israel]] at the waters of Meribah of Kadesh, in the wilderness of Zin; because you didn't sanctify me in the midst of the children of Israel. ^51

For you shall see the land before you; but you shall not go there into the land which I give the children of [[people/Jacob|Israel]]. ^52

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