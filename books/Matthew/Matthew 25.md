---
type: chapter
book: Matthew 
book_id: 40 
chapter: 25
verses: 46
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
## Chapter 25
"Then the Kingdom of Heaven will be like ten virgins, who took their lamps, and went out to meet the bridegroom. ^1

Five of them were foolish, and five were wise. ^2

Those who were foolish, when they took their lamps, took no oil with them, ^3

but the wise took oil in their vessels with their lamps. ^4

Now while the bridegroom delayed, they all slumbered and slept. ^5

But at midnight there was a cry, 'Behold!  The bridegroom is coming! Come out to meet him!' ^6

Then all those virgins arose, and trimmed their lamps.{The end of the wick of an oil lamp needs to be cut off periodically to avoid having it become clogged with carbon deposits. The wick height is also adjusted so that the flame burns evenly and gives good light without producing a lot of smoke.} ^7

The foolish said to the wise, 'Give us some of your oil, for our lamps are going out.' ^8

But the wise answered, saying, 'What if there isn't enough for us and you?  You go rather to those who sell, and buy for yourselves.' ^9

While they went away to buy, the bridegroom came, and those who were ready went in with him to the marriage feast, and the door was shut. ^10

Afterward the other virgins also came, saying, 'Lord, Lord, open to us.' ^11

But he answered, 'Most certainly I tell you, I don't know you.' ^12

Watch therefore, for you don't know the day nor the hour in which the Son of Man is coming. ^13

"For it is like a man, going into another country, who called his own servants, and entrusted his goods to them. ^14

To one he gave five talents, to another two, to another one; to each according to his own ability.  Then he went on his journey. ^15

Immediately he who received the five talents went and traded with them, and made another five talents. ^16

In like manner he also who got the two gained another two. ^17

But he who received the one went away and dug in the earth, and hid his lord's money. ^18

"Now after a long time the lord of those servants came, and reconciled accounts with them. ^19

He who received the five talents came and brought another five talents, saying, 'Lord, you delivered to me five talents. Behold, I have gained another five talents besides them.' ^20

"His lord said to him, 'Well done, good and faithful servant. You have been faithful over a few things, I will set you over many things.  Enter into the joy of your lord.' ^21

"He also who got the two talents came and said, 'Lord, you delivered to me two talents.  Behold, I have gained another two talents besides them.' ^22

"His lord said to him, 'Well done, good and faithful servant. You have been faithful over a few things, I will set you over many things.  Enter into the joy of your lord.' ^23

"He also who had received the one talent came and said, 'Lord, I knew you that you are a hard man, reaping where you did not sow, and gathering where you did not scatter. ^24

I was afraid, and went away and hid your talent in the earth. Behold, you have what is yours.' ^25

"But his lord answered him, 'You wicked and slothful servant. You knew that I reap where I didn't sow, and gather where I didn't scatter. ^26

You ought therefore to have deposited my money with the bankers, and at my coming I should have received back my own with interest. ^27

Take away therefore the talent from him, and give it to him who has the ten talents. ^28

For to everyone who has will be given, and he will have abundance, but from him who doesn't have, even that which he has will be taken away. ^29

Throw out the unprofitable servant into the outer darkness, where there will be weeping and gnashing of teeth.' ^30

"But when the [[people/YHVH|Son of Man]] comes in his glory, and all the holy angels with him, then he will sit on the throne of his glory. ^31

Before him all the nations will be gathered, and he will separate them one from another, as a shepherd separates the sheep from the goats. ^32

He will set the sheep on his right hand, but the goats on the left. ^33

Then the [[people/YHVH|King]] will tell those on his right hand, 'Come, blessed of my [[people/YHVH_2|Father]], inherit the Kingdom prepared for you from the foundation of the world; ^34

for I was hungry, and you gave me food to eat; I was thirsty, and you gave me drink; I was a stranger, and you took me in; ^35

naked, and you clothed me; I was sick, and you visited me; I was in prison, and you came to me.' ^36

"Then the righteous will answer him, saying, '[[people/YHVH|Lord]], when did we see you hungry, and feed you; or thirsty, and give you a drink? ^37

When did we see you as a stranger, and take you in; or naked, and clothe you? ^38

When did we see you sick, or in prison, and come to you?' ^39

"The [[people/YHVH|King]] will answer them, 'Most certainly I tell you, inasmuch as you did it to one of the least of these my brothers{The word for "brothers" here may be also correctly translated "brothers and sisters" or "siblings."}, you did it to me.' ^40

Then he will say also to those on the left hand, 'Depart from me, you cursed, into the eternal fire which is prepared for [[people/Satan|the devil]] and his angels; ^41

for I was hungry, and you didn't give me food to eat; I was thirsty, and you gave me no drink; ^42

I was a stranger, and you didn't take me in; naked, and you didn't clothe me; sick, and in prison, and you didn't visit me.' ^43

"Then they will also answer, saying, '[[people/YHVH|Lord]], when did we see you hungry, or thirsty, or a stranger, or naked, or sick, or in prison, and didn't help you?' ^44

"Then he will answer them, saying, 'Most certainly I tell you, inasmuch as you didn't do it to one of the least of these, you didn't do it to me.' ^45

These will go away into eternal punishment, but the righteous into eternal life." ^46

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