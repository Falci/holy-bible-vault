---
type: chapter
book: Mark 
book_id: 41 
chapter: 7
verses: 37
---
# Mark 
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
## Chapter 7
Then the Pharisees, and some of the scribes gathered together to him, having come from Jerusalem. ^1

Now when they saw some of his disciples eating bread with defiled, that is, unwashed, hands, they found fault. ^2

(For the Pharisees, and all the Jews, don't eat unless they wash their hands and forearms, holding to the tradition of the elders. ^3

They don't eat when they come from the marketplace, unless they bathe themselves, and there are many other things, which they have received to hold to:  washings of cups, pitchers, bronze vessels, and couches.) ^4

The Pharisees and the scribes asked him, "Why don't your disciples walk according to the tradition of the elders, but eat their bread with unwashed hands?" ^5

He answered them, "Well did [[people/Isaiah|Isaiah]] prophesy of you hypocrites, as it is written, 'This people honors me with their lips, but their heart is far from me. ^6

But in vain do they worship me, teaching as doctrines the commandments of men.'{Isaiah 29:13} ^7

"For you set aside the commandment of [[people/YHVH|God]], and hold tightly to the tradition of men--the washing of pitchers and cups, and you do many other such things." ^8

He said to them, "Full well do you reject the commandment of [[people/YHVH|God]], that you may keep your tradition. ^9

For [[people/Moses|Moses]] said, 'Honor your father and your mother;'{Exodus 20:12; Deuteronomy 5:16} and, 'He who speaks evil of father or mother, let him be put to death.'{Exodus 21:17; Leviticus 20:9} ^10

But you say, 'If a man tells his father or his mother, "Whatever profit you might have received from me is Corban{Corban is a Hebrew word for an offering devoted to God.}, that is to say, given to God;"' ^11

then you no longer allow him to do anything for his father or his mother, ^12

making void the word of [[people/YHVH|God]] by your tradition, which you have handed down.  You do many things like this." ^13

He called all the multitude to himself, and said to them, "Hear me, all of you, and understand. ^14

There is nothing from outside of the man, that going into him can defile him; but the things which proceed out of the man are those that defile the man. ^15

If anyone has ears to hear, let him hear!" ^16

When he had entered into a house away from the multitude, his disciples asked him about the parable. ^17

He said to them, "Are you thus without understanding also? Don't you perceive that whatever goes into the man from outside can't defile him, ^18

because it doesn't go into his heart, but into his stomach, then into the latrine, thus making all foods clean?" ^19

He said, "That which proceeds out of the man, that defiles the man. ^20

For from within, out of the hearts of men, proceed evil thoughts, adulteries, sexual sins, murders, thefts, ^21

covetings, wickedness, deceit, lustful desires, an evil eye, blasphemy, pride, and foolishness. ^22

All these evil things come from within, and defile the man." ^23

From there he arose, and went away into the borders of Tyre and Sidon.  He entered into a house, and didn't want anyone to know it, but he couldn't escape notice. ^24

For a woman, whose little daughter had an unclean spirit, having heard of him, came and fell down at his feet. ^25

Now the woman was a Greek, a Syrophoenician by race. She begged him that he would cast the demon out of her daughter. ^26

But Jesus said to her, "Let the children be filled first, for it is not appropriate to take the children's bread and throw it to the dogs." ^27

But she answered him, "Yes, [[people/YHVH|Lord]].  Yet even the dogs under the table eat the children's crumbs." ^28

He said to her, "For this saying, go your way.  The demon has gone out of your daughter." ^29

She went away to her house, and found the child having been laid on the bed, with the demon gone out. ^30

Again he departed from the borders of Tyre and Sidon, and came to the sea of Galilee, through the midst of the region of Decapolis. ^31

They brought to him one who was deaf and had an impediment in his speech.  They begged him to lay his hand on him. ^32

He took him aside from the multitude, privately, and put his fingers into his ears, and he spat, and touched his tongue. ^33

Looking up to heaven, he sighed, and said to him, "Ephphatha!" that is, "Be opened!" ^34

Immediately his ears were opened, and the impediment of his tongue was released, and he spoke clearly. ^35

He commanded them that they should tell no one, but the more he commanded them, so much the more widely they proclaimed it. ^36

They were astonished beyond measure, saying, "He has done all things well.  He makes even the deaf hear, and the mute speak!" ^37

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