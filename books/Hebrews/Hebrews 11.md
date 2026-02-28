---
type: chapter
book: Hebrews 
book_id: 58 
chapter: 11
verses: 40
---
# Hebrews 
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
## Chapter 11
Now faith is assurance of things hoped for, proof of things not seen. ^1

For by this, the elders obtained testimony. ^2

By faith, we understand that the universe has been framed by the word of [[people/YHVH|God]], so that what is seen has not been made out of things which are visible. ^3

By faith, [[people/Abel|Abel]] offered to [[people/YHVH|God]] a more excellent sacrifice than [[people/Cain|Cain]], through which he had testimony given to him that he was righteous, God testifying with respect to his gifts; and through it he, being dead, still speaks. ^4

By faith, [[people/Enoch|Enoch]] was taken away, so that he wouldn't see death, and he was not found, because [[people/YHVH|God]] translated him. For he has had testimony given to him that before his translation he had been well pleasing to God. ^5

Without faith it is impossible to be well pleasing to him, for he who comes to [[people/YHVH|God]] must believe that he exists, and that he is a rewarder of those who seek him. ^6

By faith, [[people/Noah|Noah]], being warned about things not yet seen, moved with godly fear, prepared an ark for the saving of his house, through which he condemned the world, and became heir of the righteousness which is according to faith. ^7

By faith, [[people/Abram|Abraham]], when he was called, obeyed to go out to the place which he was to receive for an inheritance. He went out, not knowing where he went. ^8

By faith, he lived as an alien in the land of promise, as in a land not his own, dwelling in tents, with [[people/Isaac|Isaac]] and [[people/Jacob|Jacob]], the heirs with him of the same promise. ^9

For he looked for the city which has the foundations, whose builder and maker is [[people/YHVH|God]]. ^10

By faith, even [[people/Sarai|Sarah]] herself received power to conceive, and she bore a child when she was past age, since she counted him faithful who had promised. ^11

Therefore as many as the stars of the sky in multitude, and as innumerable as the sand which is by the sea shore, were fathered by one man, and him as good as dead. ^12

These all died in faith, not having received the promises, but having seen{TR adds "and being convinced of"} them and embraced them from afar, and having confessed that they were strangers and pilgrims on the earth. ^13

For those who say such things make it clear that they are seeking a country of their own. ^14

If indeed they had been thinking of that country from which they went out, they would have had enough time to return. ^15

But now they desire a better country, that is, a heavenly one. Therefore [[people/YHVH|God]] is not ashamed of them, to be called their God, for he has prepared a city for them. ^16

By faith, [[people/Abram|Abraham]], being tested, offered up [[people/Isaac|Isaac]]. Yes, he who had gladly received the promises was offering up his one and only son; ^17

even he to whom it was said, "In [[people/Isaac|Isaac]] will your seed be called;"{Genesis 21:12} ^18

concluding that [[people/YHVH|God]] is able to raise up even from the dead. Figuratively speaking, he also did receive him back from the dead. ^19

By faith, [[people/Isaac|Isaac]] blessed [[people/Jacob|Jacob]] and [[people/Esau|Esau]], even concerning things to come. ^20

By faith, [[people/Jacob|Jacob]], when he was dying, blessed each of the sons of [[people/Joseph|Joseph]], and worshiped, leaning on the top of his staff. ^21

By faith, [[people/Joseph|Joseph]], when his end was near, made mention of the departure of the children of [[people/Jacob|Israel]]; and gave instructions concerning his bones. ^22

By faith, [[people/Moses|Moses]], when he was born, was hidden for three months by his parents, because they saw that he was a beautiful child, and they were not afraid of the king's commandment. ^23

By faith, [[people/Moses|Moses]], when he had grown up, refused to be called the son of [[people/Pharaoh_3|Pharaoh]]'s daughter, ^24

choosing rather to share ill treatment with [[people/YHVH|God]]'s people, than to enjoy the pleasures of sin for a time; ^25

accounting the reproach of [[people/YHVH|Christ]] greater riches than the treasures of Egypt; for he looked to the reward. ^26

By faith, he left Egypt, not fearing the wrath of the king; for he endured, as seeing him who is invisible. ^27

By faith, he kept the Passover, and the sprinkling of the blood, that the destroyer of the firstborn should not touch them. ^28

By faith, they passed through the Red Sea as on dry land. When the Egyptians tried to do so, they were swallowed up. ^29

By faith, the walls of Jericho fell down, after they had been encircled for seven days. ^30

By faith, [[people/Rahab|Rahab]] the prostitute, didn't perish with those who were disobedient, having received the spies in peace. ^31

What more shall I say?  For the time would fail me if I told of [[people/Gideon|Gideon]], [[people/Barak|Barak]], [[people/Samson|Samson]], [[people/Jephthah|Jephthah]], [[people/David|David]], [[people/Samuel_2|Samuel]], and the prophets; ^32

who, through faith subdued kingdoms, worked out righteousness, obtained promises, stopped the mouths of lions,{Daniel 6:22-23} ^33

quenched the power of fire,{Daniel 3:1-30} escaped the edge of the sword,{1 Kings 19:1-3; 2 Kings 6:31-7:20} from weakness were made strong, grew mighty in war, and caused foreign armies to flee. ^34

Women received their dead by resurrection.{1 Kings 19:1-3; 2 Kings 6:31-7:20} Others were tortured, not accepting their deliverance, that they might obtain a better resurrection. ^35

Others were tried by mocking and scourging, yes, moreover by bonds and imprisonment. ^36

They were stoned.{2 Chronicles 24:20-21} They were sawn apart. They were tempted.  They were slain with the sword.{Jeremiah 26:20-23; 1 Kings 19:10} They went around in sheep skins and in goat skins; being destitute, afflicted, ill-treated ^37

(of whom the world was not worthy), wandering in deserts, mountains, caves, and the holes of the earth. ^38

These all, having had testimony given to them through their faith, didn't receive the promise, ^39

[[people/YHVH|God]] having provided some better thing concerning us, so that apart from us they should not be made perfect. ^40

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