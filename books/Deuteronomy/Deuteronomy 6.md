---
type: chapter
book: Deuteronomy 
book_id: 5 
chapter: 6
verses: 25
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
## Chapter 6
Now this is the commandment, the statutes, and the ordinances, which Yahweh your God commanded to teach you, that you might do them in the land where you go over to possess it; ^1

that you might fear Yahweh your God, to keep all his statutes and his commandments, which I command you, you, and your son, and your son's son, all the days of your life; and that your days may be prolonged. ^2

Hear therefore, Israel, and observe to do it; that it may be well with you, and that you may increase mightily, as Yahweh, the God of your fathers, has promised to you, in a land flowing with milk and honey. ^3

Hear, Israel:  Yahweh is our God; Yahweh is one: ^4

and you shall love Yahweh your God with all your heart, and with all your soul, and with all your might. ^5

These words, which I command you this day, shall be on your heart; ^6

and you shall teach them diligently to your children, and shall talk of them when you sit in your house, and when you walk by the way, and when you lie down, and when you rise up. ^7

You shall bind them for a sign on your hand, and they shall be for symbols between your eyes. ^8

You shall write them on the door posts of your house, and on your gates. ^9

It shall be, when Yahweh your God shall bring you into the land which he swore to your fathers, to [[people/Abram|Abraham]], to [[people/Isaac|Isaac]], and to [[people/Jacob|Jacob]], to give you, great and goodly cities, which you didn't build, ^10

and houses full of all good things, which you didn't fill, and cisterns dug out, which you didn't dig, vineyards and olive trees, which you didn't plant, and you shall eat and be full; ^11

then beware lest you forget Yahweh, who brought you forth out of the land of Egypt, out of the house of bondage. ^12

You shall fear Yahweh your God; and him shall you serve, and shall swear by his name. ^13

You shall not go after other gods, of the gods of the peoples who are round about you; ^14

for Yahweh your [[people/YHVH|God]] in the midst of you is a jealous God; lest the anger of Yahweh your God be kindled against you, and he destroy you from off the face of the earth. ^15

You shall not tempt Yahweh your God, as you tempted him in Massah. ^16

You shall diligently keep the commandments of Yahweh your God, and his testimonies, and his statutes, which he has commanded you. ^17

You shall do that which is right and good in the sight of Yahweh; that it may be well with you, and that you may go in and possess the good land which Yahweh swore to your fathers, ^18

to thrust out all your enemies from before you, as Yahweh has spoken. ^19

When your son asks you in time to come, saying, What mean the testimonies, and the statutes, and the ordinances, which Yahweh our God has commanded you? ^20

then you shall tell your son, We were [[people/Pharaoh_4|Pharaoh]]'s bondservants in Egypt:  and Yahweh brought us out of Egypt with a mighty hand; ^21

and Yahweh showed great and awesome signs and wonders on Egypt, on [[people/Pharaoh_4|Pharaoh]], and on all his house, before our eyes; ^22

and he brought us out from there, that he might bring us in, to give us the land which he swore to our fathers. ^23

Yahweh commanded us to do all these statutes, to fear Yahweh our God, for our good always, that he might preserve us alive, as at this day. ^24

It shall be righteousness to us, if we observe to do all this commandment before Yahweh our God, as he has commanded us. ^25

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