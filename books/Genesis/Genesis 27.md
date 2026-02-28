---
type: chapter
book: Genesis 
book_id: 1 
chapter: 27
verses: 46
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
## Chapter 27
It happened, that when [[people/Isaac|Isaac]] was old, and his eyes were dim, so that he could not see, he called [[people/Esau|Esau]] his elder son, and said to him, "My son?"  He said to him, "Here I am." ^1

He said, "See now, I am old.  I don't know the day of my death. ^2

Now therefore, please take your weapons, your quiver and your bow, and go out to the field, and take me venison. ^3

Make me savory food, such as I love, and bring it to me, that I may eat, and that my soul may bless you before I die." ^4

[[people/Rebekah|Rebekah]] heard when [[people/Isaac|Isaac]] spoke to [[people/Esau|Esau]] his son. Esau went to the field to hunt for venison, and to bring it. ^5

[[people/Rebekah|Rebekah]] spoke to [[people/Jacob|Jacob]] her son, saying, "Behold, I heard your father speak to [[people/Esau|Esau]] your brother, saying, ^6

'Bring me venison, and make me savory food, that I may eat, and bless you before Yahweh before my death.' ^7

Now therefore, my son, obey my voice according to that which I command you. ^8

Go now to the flock, and get me from there two good kids of the goats.  I will make them savory food for your father, such as he loves. ^9

You shall bring it to your father, that he may eat, so that he may bless you before his death." ^10

[[people/Jacob|Jacob]] said to [[people/Rebekah|Rebekah]] his mother, "Behold, [[people/Esau|Esau]] my brother is a hairy man, and I am a smooth man. ^11

What if my father touches me?  I will seem to him as a deceiver, and I would bring a curse on myself, and not a blessing." ^12

His mother said to him, "Let your curse be on me, my son. Only obey my voice, and go get them for me." ^13

He went, and got them, and brought them to his mother. His mother made savory food, such as his father loved. ^14

[[people/Rebekah|Rebekah]] took the good clothes of [[people/Esau|Esau]], her elder son, which were with her in the house, and put them on [[people/Jacob|Jacob]], her younger son. ^15

She put the skins of the kids of the goats on his hands, and on the smooth of his neck. ^16

She gave the savory food and the bread, which she had prepared, into the hand of her son [[people/Jacob|Jacob]]. ^17

He came to his father, and said, "My father?"  He said, "Here I am. Who are you, my son?" ^18

[[people/Jacob|Jacob]] said to his father, "I am [[people/Esau|Esau]] your firstborn. I have done what you asked me to do.  Please arise, sit and eat of my venison, that your soul may bless me." ^19

[[people/Isaac|Isaac]] said to his son, "How is it that you have found it so quickly, my son?"  He said, "Because Yahweh your God gave me success." ^20

[[people/Isaac|Isaac]] said to [[people/Jacob|Jacob]], "Please come near, that I may feel you, my son, whether you are really my son [[people/Esau|Esau]] or not." ^21

[[people/Jacob|Jacob]] went near to [[people/Isaac|Isaac]] his father.  He felt him, and said, "The voice is Jacob's voice, but the hands are the hands of [[people/Esau|Esau]]." ^22

He didn't recognize him, because his hands were hairy, like his brother, [[people/Esau|Esau]]'s hands.  So he blessed him. ^23

He said, "Are you really my son [[people/Esau|Esau]]?"  He said, "I am." ^24

He said, "Bring it near to me, and I will eat of my son's venison, that my soul may bless you."  He brought it near to him, and he ate. He brought him wine, and he drank. ^25

His father [[people/Isaac|Isaac]] said to him, "Come near now, and kiss me, my son." ^26

He came near, and kissed him.  He smelled the smell of his clothing, and blessed him, and said, "Behold, the smell of my son is as the smell of a field which Yahweh has blessed. ^27

[[people/YHVH|God]] give you of the dew of the sky, of the fatness of the earth, and plenty of grain and new wine. ^28

Let peoples serve you, and nations bow down to you. Be lord over your brothers.  Let your mother's sons bow down to you.  Cursed be everyone who curses you. Blessed be everyone who blesses you." ^29

It happened, as soon as [[people/Isaac|Isaac]] had made an end of blessing [[people/Jacob|Jacob]], and Jacob had just gone out from the presence of Isaac his father, that [[people/Esau|Esau]] his brother came in from his hunting. ^30

He also made savory food, and brought it to his father. He said to his father, "Let my father arise, and eat of his son's venison, that your soul may bless me." ^31

[[people/Isaac|Isaac]] his father said to him, "Who are you?"  He said, "I am your son, your firstborn, [[people/Esau|Esau]]." ^32

[[people/Isaac|Isaac]] trembled violently, and said, "Who, then, is he who has taken venison, and brought it me, and I have eaten of all before you came, and have blessed him?  Yes, he will be blessed." ^33

When [[people/Esau|Esau]] heard the words of his father, he cried with an exceeding great and bitter cry, and said to his father, "Bless me, even me also, my father." ^34

He said, "Your brother came with deceit, and has taken away your blessing." ^35

He said, "Isn't he rightly named [[people/Jacob|Jacob]]?  For he has supplanted me these two times.  He took away my birthright. See, now he has taken away my blessing."  He said, "Haven't you reserved a blessing for me?" ^36

[[people/Isaac|Isaac]] answered [[people/Esau|Esau]], "Behold, I have made him your lord, and all his brothers have I given to him for servants. With grain and new wine have I sustained him.  What then will I do for you, my son?" ^37

[[people/Esau|Esau]] said to his father, "Have you but one blessing, my father? Bless me, even me also, my father."  Esau lifted up his voice, and wept. ^38

[[people/Isaac|Isaac]] his father answered him, "Behold, of the fatness of the earth will be your dwelling, and of the dew of the sky from above. ^39

By your sword will you live, and you will serve your brother. It will happen, when you will break loose, that you shall shake his yoke from off your neck." ^40

[[people/Esau|Esau]] hated [[people/Jacob|Jacob]] because of the blessing with which his father blessed him.  Esau said in his heart, "The days of mourning for my father are at hand.  Then I will kill my brother Jacob." ^41

The words of [[people/Esau|Esau]], her elder son, were told to [[people/Rebekah|Rebekah]]. She sent and called [[people/Jacob|Jacob]], her younger son, and said to him, "Behold, your brother Esau comforts himself about you by planning to kill you. ^42

Now therefore, my son, obey my voice.  Arise, flee to [[people/Laban|Laban]], my brother, in Haran. ^43

Stay with him a few days, until your brother's fury turns away; ^44

until your brother's anger turn away from you, and he forgets what you have done to him.  Then I will send, and get you from there. Why should I be bereaved of you both in one day?" ^45

[[people/Rebekah|Rebekah]] said to [[people/Isaac|Isaac]], "I am weary of my life because of the daughters of [[people/Heth|Heth]].  If [[people/Jacob|Jacob]] takes a wife of the daughters of Heth, such as these, of the daughters of the land, what good will my life do me?" ^46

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