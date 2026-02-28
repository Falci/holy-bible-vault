---
type: chapter
book: Genesis 
book_id: 1 
chapter: 18
verses: 33
---
# Genesis 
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
## Chapter 18
Yahweh appeared to him by the oaks of Mamre, as he sat in the tent door in the heat of the day. ^1

He lifted up his eyes and looked, and saw that three men stood opposite him.  When he saw them, he ran to meet them from the tent door, and bowed himself to the earth, ^2

and said, "My lord, if now I have found favor in your sight, please don't go away from your servant. ^3

Now let a little water be fetched, wash your feet, and rest yourselves under the tree. ^4

I will get a morsel of bread so you can refresh your heart. After that you may go your way, now that you have come to your servant."  They said, "Very well, do as you have said." ^5

[[people/Abram|Abraham]] hurried into the tent to [[people/Sarai|Sarah]], and said, "Quickly make ready three measures of fine meal, knead it, and make cakes." ^6

[[people/Abram|Abraham]] ran to the herd, and fetched a tender and good calf, and gave it to the servant.  He hurried to dress it. ^7

He took butter, milk, and the calf which he had dressed, and set it before them.  He stood by them under the tree, and they ate. ^8

They said to him, "Where is [[people/Sarai|Sarah]], your wife? He said, "See, in the tent." ^9

He said, "I will certainly return to you when the season comes round.  Behold, [[people/Sarai|Sarah]] your wife will have a son." Sarah heard in the tent door, which was behind him. ^10

Now [[people/Abram|Abraham]] and [[people/Sarai|Sarah]] were old, well advanced in age. It had ceased to be with Sarah after the manner of women. ^11

[[people/Sarai|Sarah]] laughed within herself, saying, "After I have grown old will I have pleasure, my lord being old also?" ^12

Yahweh said to [[people/Abram|Abraham]], "Why did [[people/Sarai|Sarah]] laugh, saying, 'Will I really bear a child, yet I am old?' ^13

Is anything too hard for Yahweh?  At the set time I will return to you, when the season comes round, and [[people/Sarai|Sarah]] will have a son." ^14

Then [[people/Sarai|Sarah]] denied, saying, "I didn't laugh," for she was afraid. He said, "No, but you did laugh." ^15

The men rose up from there, and looked toward Sodom. [[people/Abram|Abraham]] went with them to see them on their way. ^16

Yahweh said, "Will I hide from [[people/Abram|Abraham]] what I do, ^17

seeing that [[people/Abram|Abraham]] has surely become a great and mighty nation, and all the nations of the earth will be blessed in him? ^18

For I have known him, to the end that he may command his children and his household after him, that they may keep the way of Yahweh, to do righteousness and justice; to the end that Yahweh may bring on [[people/Abram|Abraham]] that which he has spoken of him." ^19

Yahweh said, "Because the cry of Sodom and Gomorrah is great, and because their sin is very grievous, ^20

I will go down now, and see whether their deeds are as bad as the reports which have come to me.  If not, I will know." ^21

The men turned from there, and went toward Sodom, but [[people/Abram|Abraham]] stood yet before Yahweh. ^22

[[people/Abram|Abraham]] drew near, and said, "Will you consume the righteous with the wicked? ^23

What if there are fifty righteous within the city? Will you consume and not spare the place for the fifty righteous who are in it? ^24

Be it far from you to do things like that, to kill the righteous with the wicked, so that the righteous should be like the wicked. May that be far from you.  Shouldn't the [[people/YHVH|Judge of all the earth]] do right?" ^25

Yahweh said, "If I find in Sodom fifty righteous within the city, then I will spare all the place for their sake." ^26

[[people/Abram|Abraham]] answered, "See now, I have taken it on myself to speak to the Lord, who am but dust and ashes. ^27

What if there will lack five of the fifty righteous? Will you destroy all the city for lack of five?"  He said, "I will not destroy it, if I find forty-five there." ^28

He spoke to him yet again, and said, "What if there are forty found there?"  He said, "I will not do it for the forty's sake." ^29

He said, "Oh don't let the [[people/YHVH|Lord]] be angry, and I will speak. What if there are thirty found there?"  He said, "I will not do it, if I find thirty there." ^30

He said, "See now, I have taken it on myself to speak to the [[people/YHVH|Lord]]. What if there are twenty found there?"  He said, "I will not destroy it for the twenty's sake." ^31

He said, "Oh don't let the [[people/YHVH|Lord]] be angry, and I will speak just once more.  What if ten are found there?" He said, "I will not destroy it for the ten's sake." ^32

Yahweh went his way, as soon as he had finished communing with [[people/Abram|Abraham]], and Abraham returned to his place. ^33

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