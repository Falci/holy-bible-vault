---
type: chapter
book: Deuteronomy 
book_id: 5 
chapter: 4
verses: 49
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
## Chapter 4
Now, Israel, listen to the statutes and to the ordinances, which I teach you, to do them; that you may live, and go in and possess the land which Yahweh, the God of your fathers, gives you. ^1

You shall not add to the word which I command you, neither shall you diminish from it, that you may keep the commandments of Yahweh your God which I command you. ^2

Your eyes have seen what Yahweh did because of Baal Peor; for all the men who followed Baal Peor, Yahweh your God has destroyed them from the midst of you. ^3

But you who did cleave to Yahweh your God are alive everyone of you this day. ^4

Behold, I have taught you statutes and ordinances, even as Yahweh my God commanded me, that you should do so in the midst of the land where you go in to possess it. ^5

Keep therefore and do them; for this is your wisdom and your understanding in the sight of the peoples, who shall hear all these statutes, and say, Surely this great nation is a wise and understanding people. ^6

For what great nation is there, that has a god so near to them, as Yahweh our God is whenever we call on him? ^7

What great nation is there, that has statutes and ordinances so righteous as all this law, which I set before you this day? ^8

Only take heed to yourself, and keep your soul diligently, lest you forget the things which your eyes saw, and lest they depart from your heart all the days of your life; but make them known to your children and your children's children; ^9

the day that you stood before Yahweh your God in Horeb, when Yahweh said to me, Assemble me the people, and I will make them hear my words, that they may learn to fear me all the days that they live on the earth, and that they may teach their children. ^10

You came near and stood under the mountain; and the mountain burned with fire to the heart of the sky, with darkness, cloud, and thick darkness. ^11

Yahweh spoke to you out of the midst of the fire: you heard the voice of words, but you saw no form; only [you heard] a voice. ^12

He declared to you his covenant, which he commanded you to perform, even the ten commandments; and he wrote them on two tables of stone. ^13

Yahweh commanded me at that time to teach you statutes and ordinances, that you might do them in the land where you go over to possess it. ^14

Take therefore good heed to yourselves; for you saw no manner of form on the day that Yahweh spoke to you in Horeb out of the midst of the fire. ^15

Lest you corrupt yourselves, and make yourself an engraved image in the form of any figure, the likeness of male or female, ^16

the likeness of any animal that is on the earth, the likeness of any winged bird that flies in the sky, ^17

the likeness of anything that creeps on the ground, the likeness of any fish that is in the water under the earth; ^18

and lest you lift up your eyes to the sky, and when you see the sun and the moon and the stars, even all the army of the sky, you are drawn away and worship them, and serve them, which Yahweh your God has allotted to all the peoples under the whole sky. ^19

But Yahweh has taken you, and brought you forth out of the iron furnace, out of Egypt, to be to him a people of inheritance, as at this day. ^20

Furthermore Yahweh was angry with me for your sakes, and swore that I should not go over the Jordan, and that I should not go in to that good land, which Yahweh your God gives you for an inheritance: ^21

but I must die in this land, I must not go over the Jordan; but you shall go over, and possess that good land. ^22

Take heed to yourselves, lest you forget the covenant of Yahweh your God, which he made with you, and make you an engraved image in the form of anything which Yahweh your God has forbidden you. ^23

For Yahweh your [[people/YHVH|God]] is a devouring fire, a jealous God. ^24

When you shall father children, and children's children, and you shall have been long in the land, and shall corrupt yourselves, and make an engraved image in the form of anything, and shall do that which is evil in the sight of Yahweh your God, to provoke him to anger; ^25

I call heaven and earth to witness against you this day, that you shall soon utterly perish from off the land whereunto you go over the Jordan to possess it; you shall not prolong your days on it, but shall utterly be destroyed. ^26

Yahweh will scatter you among the peoples, and you shall be left few in number among the nations, where Yahweh shall lead you away. ^27

There you shall serve gods, the work of men's hands, wood and stone, which neither see, nor hear, nor eat, nor smell. ^28

But from there you shall seek Yahweh your God, and you shall find him, when you search after him with all your heart and with all your soul. ^29

When you are in oppression, and all these things are come on you, in the latter days you shall return to Yahweh your God, and listen to his voice: ^30

for Yahweh your [[people/YHVH|God]] is a merciful God; he will not fail you, neither destroy you, nor forget the covenant of your fathers which he swore to them. ^31

For ask now of the days that are past, which were before you, since the day that [[people/YHVH|God]] created man on the earth, and from the one end of the sky to the other, whether there has been [any such thing] as this great thing is, or has been heard like it? ^32

Did ever a people hear the voice of [[people/YHVH|God]] speaking out of the midst of the fire, as you have heard, and live? ^33

Or has God tried to go and take him a nation from the midst of [another] nation, by trials, by signs, and by wonders, and by war, and by a mighty hand, and by an outstretched arm, and by great terrors, according to all that Yahweh your God did for you in Egypt before your eyes? ^34

To you it was shown, that you might know that Yahweh he is [[people/YHVH|God]]; there is none else besides him. ^35

Out of heaven he made you to hear his voice, that he might instruct you:  and on earth he made you to see his great fire; and you heard his words out of the midst of the fire. ^36

Because he loved your fathers, therefore he chose their seed after them, and brought you out with his presence, with his great power, out of Egypt; ^37

to drive out nations from before you greater and mightier than you, to bring you in, to give you their land for an inheritance, as at this day. ^38

Know therefore this day, and lay it to your heart, that Yahweh he is God in heaven above and on the earth beneath; there is none else. ^39

You shall keep his statutes, and his commandments, which I command you this day, that it may go well with you, and with your children after you, and that you may prolong your days in the land, which Yahweh your [[people/YHVH|God]] gives you, forever. ^40

Then [[people/Moses|Moses]] set apart three cities beyond the Jordan toward the sunrise; ^41

that the manslayer might flee there, who kills his neighbor unawares, and didn't hate him in time past; and that fleeing to one of these cities he might live: ^42

[namely], Bezer in the wilderness, in the plain country, for the Reubenites; and Ramoth in Gilead, for the Gadites; and Golan in Bashan, for the Manassites. ^43

This is the law which [[people/Moses|Moses]] set before the children of [[people/Jacob|Israel]]: ^44

these are the testimonies, and the statutes, and the ordinances, which [[people/Moses|Moses]] spoke to the children of [[people/Jacob|Israel]], when they came forth out of Egypt, ^45

beyond the Jordan, in the valley over against Beth Peor, in the land of [[people/Sihon|Sihon]] king of the Amorites, who lived at Heshbon, whom [[people/Moses|Moses]] and the children of [[people/Jacob|Israel]] struck, when they came forth out of Egypt. ^46

They took his land in possession, and the land of [[people/Og|Og]] king of Bashan, the two kings of the Amorites, who were beyond the Jordan toward the sunrise; ^47

from Aroer, which is on the edge of the valley of the Arnon, even to Mount Sion (the same is Hermon), ^48

and all the Arabah beyond the Jordan eastward, even to the sea of the Arabah, under the slopes of Pisgah. ^49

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