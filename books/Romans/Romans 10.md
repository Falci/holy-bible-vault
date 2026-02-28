---
type: chapter
book: Romans 
book_id: 45 
chapter: 10
verses: 21
---
# Romans 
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
## Chapter 10
Brothers, my heart's desire and my prayer to [[people/YHVH|God]] is for Israel, that they may be saved. ^1

For I testify about them that they have a zeal for [[people/YHVH|God]], but not according to knowledge. ^2

For being ignorant of [[people/YHVH|God]]'s righteousness, and seeking to establish their own righteousness, they didn't subject themselves to the righteousness of God. ^3

For [[people/YHVH|Christ]] is the fulfillment{or, completion, or end} of the law for righteousness to everyone who believes. ^4

For [[people/Moses|Moses]] writes about the righteousness of the law, "The one who does them will live by them."{Leviticus 18:5} ^5

But the righteousness which is of faith says this, "Don't say in your heart, 'Who will ascend into heaven?'{Deuteronomy 30:12} (that is, to bring [[people/YHVH|Christ]] down); ^6

or, 'Who will descend into the abyss?'{Deuteronomy 30:13} (that is, to bring [[people/YHVH|Christ]] up from the dead.)" ^7

But what does it say?  "The word is near you, in your mouth, and in your heart;"{Deuteronomy 30:14} that is, the word of faith, which we preach: ^8

that if you will confess with your mouth that [[people/YHVH|Jesus]] is [[people/YHVH|Lord]], and believe in your heart that [[people/YHVH|God]] raised him from the dead, you will be saved. ^9

For with the heart, one believes unto righteousness; and with the mouth confession is made unto salvation. ^10

For the Scripture says, "Whoever believes in him will not be disappointed."{Isaiah 28:16} ^11

For there is no distinction between Jew and Greek; for the same [[people/YHVH|Lord]] is Lord of all, and is rich to all who call on him. ^12

For, "Whoever will call on the name of the Lord will be saved."{Joel 2:32} ^13

How then will they call on him in whom they have not believed? How will they believe in him whom they have not heard? How will they hear without a preacher? ^14

And how will they preach unless they are sent?  As it is written: "How beautiful are the feet of those who preach the Good News of peace, who bring glad tidings of good things!"{Isaiah 52:7} ^15

But they didn't all listen to the glad news.  For Isaiah says, "[[people/YHVH|Lord]], who has believed our report?"{Isaiah 53:1} ^16

So faith comes by hearing, and hearing by the word of God. ^17

But I say, didn't they hear?  Yes, most certainly, "Their sound went out into all the earth, their words to the ends of the world."{Psalm 19:4} ^18

But I ask, didn't Israel know?  First [[people/Moses|Moses]] says, "I will provoke you to jealousy with that which is no nation, with a nation void of understanding I will make you angry."{Deuteronomy 32:31} ^19

[[people/Isaiah|Isaiah]] is very bold, and says, "I was found by those who didn't seek me.  I was revealed to those who didn't ask for me."{Isaiah 65:1} ^20

But as to Israel he says, "All day long I stretched out my hands to a disobedient and contrary people."{Isaiah 65:2} ^21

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