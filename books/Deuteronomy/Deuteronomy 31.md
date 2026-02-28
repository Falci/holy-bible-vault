---
type: chapter
book: Deuteronomy 
book_id: 5 
chapter: 31
verses: 30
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
## Chapter 31
[[people/Moses|Moses]] went and spoke these words to all Israel. ^1

He said to them, I am one hundred twenty years old this day; I can no more go out and come in:  and Yahweh has said to me, You shall not go over this Jordan. ^2

Yahweh your God, he will go over before you; he will destroy these nations from before you, and you shall dispossess them: [and] [[people/Joshua|Joshua]], he shall go over before you, as Yahweh has spoken. ^3

Yahweh will do to them as he did to [[people/Sihon|Sihon]] and to [[people/Og|Og]], the kings of the Amorites, and to their land; whom he destroyed. ^4

Yahweh will deliver them up before you, and you shall do to them according to all the commandment which I have commanded you. ^5

Be strong and of good courage, don't be afraid, nor be scared of them:  for Yahweh your God, he it is who does go with you; he will not fail you, nor forsake you. ^6

[[people/Moses|Moses]] called to [[people/Joshua|Joshua]], and said to him in the sight of all Israel, Be strong and of good courage:  for you shall go with this people into the land which Yahweh has sworn to their fathers to give them; and you shall cause them to inherit it. ^7

Yahweh, he it is who does go before you; he will be with you, he will not fail you, neither forsake you:  don't be afraid, neither be dismayed. ^8

[[people/Moses|Moses]] wrote this law, and delivered it to the priests the sons of Levi, who bore the ark of the covenant of Yahweh, and to all the elders of Israel. ^9

[[people/Moses|Moses]] commanded them, saying, At the end of [every] seven years, in the set time of the year of release, in the feast of tents, ^10

when all Israel is come to appear before Yahweh your God in the place which he shall choose, you shall read this law before all Israel in their hearing. ^11

Assemble the people, the men and the women and the little ones, and your foreigner who is within your gates, that they may hear, and that they may learn, and fear Yahweh your God, and observe to do all the words of this law; ^12

and that their children, who have not known, may hear, and learn to fear Yahweh your God, as long as you live in the land where you go over the Jordan to possess it. ^13

Yahweh said to [[people/Moses|Moses]], Behold, your days approach that you must die: call [[people/Joshua|Joshua]], and present yourselves in the tent of meeting, that I may give him a charge.  Moses and Joshua went, and presented themselves in the tent of meeting. ^14

Yahweh appeared in the Tent in a pillar of cloud: and the pillar of cloud stood over the door of the Tent. ^15

Yahweh said to [[people/Moses|Moses]], Behold, you shall sleep with your fathers; and this people will rise up, and play the prostitute after the strange gods of the land, where they go to be among them, and will forsake me, and break my covenant which I have made with them. ^16

Then my anger shall be kindled against them in that day, and I will forsake them, and I will hide my face from them, and they shall be devoured, and many evils and troubles shall come on them; so that they will say in that day, Haven't these evils come on us because our [[people/YHVH|God]] is not among us? ^17

I will surely hide my face in that day for all the evil which they shall have worked, in that they are turned to other gods. ^18

Now therefore write you this song for you, and teach you it the children of [[people/Jacob|Israel]]:  put it in their mouths, that this song may be a witness for me against the children of Israel. ^19

For when I shall have brought them into the land which I swore to their fathers, flowing with milk and honey, and they shall have eaten and filled themselves, and grown fat; then will they turn to other gods, and serve them, and despise me, and break my covenant. ^20

It shall happen, when many evils and troubles are come on them, that this song shall testify before them as a witness; for it shall not be forgotten out of the mouths of their seed: for I know their imagination which they frame this day, before I have brought them into the land which I swore. ^21

So [[people/Moses|Moses]] wrote this song the same day, and taught it the children of [[people/Jacob|Israel]]. ^22

He gave [[people/Joshua|Joshua]] the son of [[people/Nun|Nun]] a charge, and said, Be strong and of good courage; for you shall bring the children of [[people/Jacob|Israel]] into the land which I swore to them: and I will be with you. ^23

It happened, when [[people/Moses|Moses]] had made an end of writing the words of this law in a book, until they were finished, ^24

that [[people/Moses|Moses]] commanded the Levites, who bore the ark of the covenant of Yahweh, saying, ^25

Take this book of the law, and put it by the side of the ark of the covenant of Yahweh your God, that it may be there for a witness against you. ^26

For I know your rebellion, and your stiff neck:  behold, while I am yet alive with you this day, you have been rebellious against Yahweh; and how much more after my death? ^27

Assemble to me all the elders of your tribes, and your officers, that I may speak these words in their ears, and call heaven and earth to witness against them. ^28

For I know that after my death you will utterly corrupt yourselves, and turn aside from the way which I have commanded you; and evil will happen to you in the latter days; because you will do that which is evil in the sight of Yahweh, to provoke him to anger through the work of your hands. ^29

[[people/Moses|Moses]] spoke in the ears of all the assembly of [[people/Jacob|Israel]] the words of this song, until they were finished. ^30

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