---
type: chapter
book: James 
book_id: 59 
chapter: 2
verses: 26
---
# James 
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
My brothers, don't hold the faith of our Lord Jesus Christ of glory with partiality. ^1

For if a man with a gold ring, in fine clothing, comes into your synagogue{or, meeting}, and a poor man in filthy clothing also comes in; ^2

and you pay special attention to him who wears the fine clothing, and say, "Sit here in a good place;" and you tell the poor man, "Stand there," or "Sit by my footstool;" ^3

haven't you shown partiality among yourselves, and become judges with evil thoughts? ^4

Listen, my beloved brothers.  Didn't [[people/YHVH|God]] choose those who are poor in this world to be rich in faith, and heirs of the Kingdom which he promised to those who love him? ^5

But you have dishonored the poor man.  Don't the rich oppress you, and personally drag you before the courts? ^6

Don't they blaspheme the honorable name by which you are called? ^7

However, if you fulfill the royal law, according to the Scripture, "You shall love your neighbor as yourself,"{Leviticus 19:18} you do well. ^8

But if you show partiality, you commit sin, being convicted by the law as transgressors. ^9

For whoever keeps the whole law, and yet stumbles in one point, he has become guilty of all. ^10

For he who said, "Do not commit adultery,"{Exodus 20:14; Deuteronomy 5:18} also said, "Do not commit murder."{Exodus 10:13; Deuteronomy 5:17} Now if you do not commit adultery, but murder, you have become a transgressor of the law. ^11

So speak, and so do, as men who are to be judged by a law of freedom. ^12

For judgment is without mercy to him who has shown no mercy. Mercy triumphs over judgment. ^13

What good is it, my brothers, if a man says he has faith, but has no works?  Can faith save him? ^14

And if a brother or sister is naked and in lack of daily food, ^15

and one of you tells them, "Go in peace, be warmed and filled;" and yet you didn't give them the things the body needs, what good is it? ^16

Even so faith, if it has no works, is dead in itself. ^17

Yes, a man will say, "You have faith, and I have works." Show me your faith without works, and I by my works will show you my faith. ^18

You believe that [[people/YHVH|God]] is one.  You do well.  The demons also believe, and shudder. ^19

But do you want to know, vain man, that faith apart from works is dead? ^20

Wasn't [[people/Abram|Abraham]] our father justified by works, in that he offered up [[people/Isaac|Isaac]] his son on the altar? ^21

You see that faith worked with his works, and by works faith was perfected; ^22

and the Scripture was fulfilled which says, "[[people/Abram|Abraham]] believed [[people/YHVH|God]], and it was accounted to him as righteousness;"{Genesis 15:16} and he was called the [[people/Abram|friend of God]]. ^23

You see then that by works, a man is justified, and not only by faith. ^24

In like manner wasn't [[people/Rahab|Rahab]] the prostitute also justified by works, in that she received the messengers, and sent them out another way? ^25

For as the body apart from the spirit is dead, even so faith apart from works is dead. ^26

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