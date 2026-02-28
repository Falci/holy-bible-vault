---
type: chapter
book: Matthew 
book_id: 40 
chapter: 6
verses: 34
---
# Matthew 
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
"Be careful that you don't do your charitable giving before men, to be seen by them, or else you have no reward from your Father who is in heaven. ^1

Therefore when you do merciful deeds, don't sound a trumpet before yourself, as the hypocrites do in the synagogues and in the streets, that they may get glory from men. Most certainly I tell you, they have received their reward. ^2

But when you do merciful deeds, don't let your left hand know what your right hand does, ^3

so that your merciful deeds may be in secret, then your [[people/YHVH_2|Father]] who sees in secret will reward you openly. ^4

"When you pray, you shall not be as the hypocrites, for they love to stand and pray in the synagogues and in the corners of the streets, that they may be seen by men. Most certainly, I tell you, they have received their reward. ^5

But you, when you pray, enter into your inner chamber, and having shut your door, pray to your [[people/YHVH_2|Father]] who is in secret, and your Father who sees in secret will reward you openly. ^6

In praying, don't use vain repetitions, as the Gentiles do; for they think that they will be heard for their much speaking. ^7

Therefore don't be like them, for your [[people/YHVH_2|Father]] knows what things you need, before you ask him. ^8

Pray like this:  'Our [[people/YHVH_2|Father]] in heaven, may your name be kept holy. ^9

Let your Kingdom come.  Let your will be done, as in heaven, so on earth. ^10

Give us today our daily bread. ^11

Forgive us our debts, as we also forgive our debtors. ^12

Bring us not into temptation, but deliver us from the evil one. For yours is the Kingdom, the power, and the glory forever. Amen.{NU omits "For yours is the Kingdom, the power, and the glory forever.  Amen."}' ^13

"For if you forgive men their trespasses, your heavenly Father will also forgive you. ^14

But if you don't forgive men their trespasses, neither will your [[people/YHVH_2|Father]] forgive your trespasses. ^15

"Moreover when you fast, don't be like the hypocrites, with sad faces.  For they disfigure their faces, that they may be seen by men to be fasting.  Most certainly I tell you, they have received their reward. ^16

But you, when you fast, anoint your head, and wash your face; ^17

so that you are not seen by men to be fasting, but by your [[people/YHVH_2|Father]] who is in secret, and your Father, who sees in secret, will reward you. ^18

"Don't lay up treasures for yourselves on the earth, where moth and rust consume, and where thieves break through and steal; ^19

but lay up for yourselves treasures in heaven, where neither moth nor rust consume, and where thieves don't break through and steal; ^20

for where your treasure is, there your heart will be also. ^21

"The lamp of the body is the eye.  If therefore your eye is sound, your whole body will be full of light. ^22

But if your eye is evil, your whole body will be full of darkness. If therefore the light that is in you is darkness, how great is the darkness! ^23

"No one can serve two masters, for either he will hate the one and love the other; or else he will be devoted to one and despise the other.  You can't serve both [[people/YHVH|God]] and Mammon. ^24

Therefore, I tell you, don't be anxious for your life: what you will eat, or what you will drink; nor yet for your body, what you will wear.  Isn't life more than food, and the body more than clothing? ^25

See the birds of the sky, that they don't sow, neither do they reap, nor gather into barns.  Your heavenly Father feeds them. Aren't you of much more value than they? ^26

"Which of you, by being anxious, can add one moment{literally, cubit} to his lifespan? ^27

Why are you anxious about clothing?  Consider the lilies of the field, how they grow.  They don't toil, neither do they spin, ^28

yet I tell you that even [[people/Solomon|Solomon]] in all his glory was not dressed like one of these. ^29

But if [[people/YHVH|God]] so clothes the grass of the field, which today exists, and tomorrow is thrown into the oven, won't he much more clothe you, you of little faith? ^30

"Therefore don't be anxious, saying, 'What will we eat?', 'What will we drink?' or, 'With what will we be clothed?' ^31

For the Gentiles seek after all these things, for your heavenly Father knows that you need all these things. ^32

But seek first God's Kingdom, and his righteousness; and all these things will be given to you as well. ^33

Therefore don't be anxious for tomorrow, for tomorrow will be anxious for itself.  Each day's own evil is sufficient. ^34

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