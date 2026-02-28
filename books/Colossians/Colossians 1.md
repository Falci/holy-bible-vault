---
type: chapter
book: Colossians 
book_id: 51 
chapter: 1
verses: 29
---
# Colossians 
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
## Chapter 1
[[people/Saul_2|Paul]], an apostle of Christ Jesus through the will of [[people/YHVH_2|God]], and [[people/Timothy|Timothy]] our brother, ^1

to the saints and faithful brothers{The word for "brothers" here and where context allows may also be correctly translated "brothers and sisters" or "siblings."} in [[people/YHVH|Christ]] at Colossae:  Grace to you and peace from [[people/YHVH_2|God our Father]], and the Lord Jesus Christ. ^2

We give thanks to [[people/YHVH_2|God]] the [[people/YHVH_2|Father]] of our [[people/YHVH|Lord Jesus Christ]], praying always for you, ^3

having heard of your faith in [[people/YHVH|Christ Jesus]], and of the love which you have toward all the saints, ^4

because of the hope which is laid up for you in the heavens, of which you heard before in the word of the truth of the Good News, ^5

which has come to you; even as it is in all the world and is bearing fruit and growing, as it does in you also, since the day you heard and knew the grace of [[people/YHVH|God]] in truth; ^6

even as you learned of [[people/Epaphroditus|Epaphras]] our beloved fellow servant, who is a faithful servant of [[people/YHVH|Christ]] on our behalf, ^7

who also declared to us your love in the Spirit. ^8

For this cause, we also, since the day we heard this, don't cease praying and making requests for you, that you may be filled with the knowledge of his will in all spiritual wisdom and understanding, ^9

that you may walk worthily of the [[people/YHVH|Lord]], to please him in all respects, bearing fruit in every good work, and increasing in the knowledge of [[people/YHVH|God]]; ^10

strengthened with all power, according to the might of his glory, for all endurance and perseverance with joy; ^11

giving thanks to the [[people/YHVH_2|Father]], who made us fit to be partakers of the inheritance of the saints in light; ^12

who delivered us out of the power of darkness, and translated us into the Kingdom of the Son of his love; ^13

in whom we have our redemption,{TR adds "through his blood,"} the forgiveness of our sins; ^14

who is the image of the invisible [[people/YHVH_2|God]], the firstborn of all creation. ^15

For by him all things were created, in the heavens and on the earth, things visible and things invisible, whether thrones or dominions or principalities or powers; all things have been created through him, and for him. ^16

He is before all things, and in him all things are held together. ^17

He is the head of the body, the assembly, who is the beginning, the firstborn from the dead; that in all things he might have the preeminence. ^18

For all the fullness was pleased to dwell in him; ^19

and through him to reconcile all things to himself, by him, whether things on the earth, or things in the heavens, having made peace through the blood of his cross. ^20

You, being in past times alienated and enemies in your mind in your evil works, ^21

yet now he has reconciled in the body of his flesh through death, to present you holy and without blemish and blameless before him, ^22

if it is so that you continue in the faith, grounded and steadfast, and not moved away from the hope of the Good News which you heard, which is being proclaimed in all creation under heaven; of which I, [[people/Saul_2|Paul]], was made a servant. ^23

Now I rejoice in my sufferings for your sake, and fill up on my part that which is lacking of the afflictions of [[people/YHVH|Christ]] in my flesh for his body's sake, which is the assembly; ^24

of which I was made a servant, according to the stewardship of [[people/YHVH|God]] which was given me toward you, to fulfill the word of God, ^25

the mystery which has been hidden for ages and generations. But now it has been revealed to his saints, ^26

to whom [[people/YHVH|God]] was pleased to make known what are the riches of the glory of this mystery among the Gentiles, which is [[people/YHVH|Christ]] in you, the hope of glory; ^27

whom we proclaim, admonishing every man and teaching every man in all wisdom, that we may present every man perfect in [[people/YHVH|Christ]] Jesus; ^28

for which I also labor, striving according to his working, which works in me mightily. ^29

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