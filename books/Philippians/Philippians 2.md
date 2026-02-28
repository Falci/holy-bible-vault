---
type: chapter
book: Philippians 
book_id: 50 
chapter: 2
verses: 30
---
# Philippians 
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
## Chapter 2
If there is therefore any exhortation in [[people/YHVH|Christ]], if any consolation of love, if any fellowship of the Spirit, if any tender mercies and compassion, ^1

make my joy full, by being like-minded, having the same love, being of one accord, of one mind; ^2

doing nothing through rivalry or through conceit, but in humility, each counting others better than himself; ^3

each of you not just looking to his own things, but each of you also to the things of others. ^4

Have this in your mind, which was also in [[people/YHVH|Christ Jesus]], ^5

who, existing in the form of [[people/YHVH|God]], didn't consider equality with God a thing to be grasped, ^6

but emptied himself, taking the form of a servant, being made in the likeness of men. ^7

And being found in human form, he humbled himself, becoming obedient to death, yes, the death of the cross. ^8

Therefore [[people/YHVH_2|God]] also highly exalted him, and gave to him the name which is above every name; ^9

that at the name of [[people/YHVH|Jesus]] every knee should bow, of those in heaven, those on earth, and those under the earth, ^10

and that every tongue should confess that [[people/YHVH|Jesus Christ]] is [[people/YHVH|Lord]], to the glory of God the Father. ^11

So then, my beloved, even as you have always obeyed, not only in my presence, but now much more in my absence, work out your own salvation with fear and trembling. ^12

For it is [[people/YHVH|God]] who works in you both to will and to work, for his good pleasure. ^13

Do all things without murmurings and disputes, ^14

that you may become blameless and harmless, children of [[people/YHVH|God]] without blemish in the midst of a crooked and perverse generation, among whom you are seen as lights in the world, ^15

holding up the word of life; that I may have something to boast in the day of [[people/YHVH|Christ]], that I didn't run in vain nor labor in vain. ^16

Yes, and if I am poured out on the sacrifice and service of your faith, I rejoice, and rejoice with you all. ^17

In the same way, you also rejoice, and rejoice with me. ^18

But I hope in the [[people/YHVH|Lord Jesus]] to send [[people/Timothy|Timothy]] to you soon, that I also may be cheered up when I know how you are doing. ^19

For I have no one else like-minded, who will truly care about you. ^20

For they all seek their own, not the things of Jesus Christ. ^21

But you know the proof of him, that, as a child serves a father, so he served with me in furtherance of the Good News. ^22

Therefore I hope to send him at once, as soon as I see how it will go with me. ^23

But I trust in the [[people/YHVH|Lord]] that I myself also will come shortly. ^24

But I counted it necessary to send to you [[people/Epaphroditus|Epaphroditus]], my brother, fellow worker, fellow soldier, and your apostle and servant of my need; ^25

since he longed for you all, and was very troubled, because you had heard that he was sick. ^26

For indeed he was sick, nearly to death, but [[people/YHVH|God]] had mercy on him; and not on him only, but on me also, that I might not have sorrow on sorrow. ^27

I have sent him therefore the more diligently, that, when you see him again, you may rejoice, and that I may be the less sorrowful. ^28

Receive him therefore in the [[people/YHVH|Lord]] with all joy, and hold such in honor, ^29

because for the work of [[people/YHVH|Christ]] he came near to death, risking his life to supply that which was lacking in your service toward me. ^30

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