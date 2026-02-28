---
type: chapter
book: Genesis 
book_id: 1 
chapter: 24
verses: 67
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
## Chapter 24
[[people/Abram|Abraham]] was old, and well stricken in age.  Yahweh had blessed Abraham in all things. ^1

[[people/Abram|Abraham]] said to his servant, the elder of his house, who ruled over all that he had, "Please put your hand under my thigh. ^2

I will make you swear by Yahweh, the [[people/YHVH|God of heaven]] and the God of the earth, that you shall not take a wife for my son of the daughters of the Canaanites, among whom I live. ^3

But you shall go to my country, and to my relatives, and take a wife for my son [[people/Isaac|Isaac]]." ^4

The servant said to him, "What if the woman isn't willing to follow me to this land?  Must I bring your son again to the land you came from?" ^5

[[people/Abram|Abraham]] said to him, "Beware that you don't bring my son there again. ^6

Yahweh, the [[people/YHVH|God of heaven]], who took me from my father's house, and from the land of my birth, who spoke to me, and who swore to me, saying, 'I will give this land to your seed{or, offspring}.' He will send his angel before you, and you shall take a wife for my son from there. ^7

If the woman isn't willing to follow you, then you shall be clear from this my oath.  Only you shall not bring my son there again." ^8

The servant put his hand under the thigh of [[people/Abram|Abraham]] his master, and swore to him concerning this matter. ^9

The servant took ten camels, of his master's camels, and departed, having a variety of good things of his master's with him. He arose, and went to Mesopotamia, to the city of [[people/Nahor_2|Nahor]]. ^10

He made the camels kneel down outside the city by the well of water at the time of evening, the time that women go out to draw water. ^11

He said, "Yahweh, the God of my master [[people/Abram|Abraham]], please give me success this day, and show kindness to my master Abraham. ^12

Behold, I am standing by the spring of water.  The daughters of the men of the city are coming out to draw water. ^13

Let it happen, that the young lady to whom I will say, 'Please let down your pitcher, that I may drink,' and she will say, 'Drink, and I will also give your camels a drink,'-- let her be the one you have appointed for your servant [[people/Isaac|Isaac]]. By this I will know that you have shown kindness to my master." ^14

It happened, before he had finished speaking, that behold, [[people/Rebekah|Rebekah]] came out, who was born to [[people/Bethuel|Bethuel]] the son of [[people/Milcah|Milcah]], the wife of [[people/Nahor_2|Nahor]], [[people/Abram|Abraham]]'s brother, with her pitcher on her shoulder. ^15

The young lady was very beautiful to look at, a virgin, neither had any man known her.  She went down to the spring, filled her pitcher, and came up. ^16

The servant ran to meet her, and said, "Please give me a drink, a little water from your pitcher." ^17

She said, "Drink, my lord."  She hurried, and let down her pitcher on her hand, and gave him drink. ^18

When she had done giving him drink, she said, "I will also draw for your camels, until they have done drinking." ^19

She hurried, and emptied her pitcher into the trough, and ran again to the well to draw, and drew for all his camels. ^20

The man looked steadfastly at her, remaining silent, to know whether Yahweh had made his journey prosperous or not. ^21

It happened, as the camels had done drinking, that the man took a golden ring of half a shekel weight, and two bracelets for her hands of ten shekels weight of gold, ^22

and said, "Whose daughter are you?  Please tell me. Is there room in your father's house for us to lodge in?" ^23

She said to him, "I am the daughter of [[people/Bethuel|Bethuel]] the son of [[people/Milcah|Milcah]], whom she bore to [[people/Nahor_2|Nahor]]." ^24

She said moreover to him, "We have both straw and provender enough, and room to lodge in." ^25

The man bowed his head, and worshiped Yahweh. ^26

He said, "Blessed be Yahweh, the God of my master [[people/Abram|Abraham]], who has not forsaken his loving kindness and his truth toward my master. As for me, Yahweh has led me in the way to the house of my master's relatives." ^27

The young lady ran, and told her mother's house about these words. ^28

[[people/Rebekah|Rebekah]] had a brother, and his name was [[people/Laban|Laban]].  Laban ran out to the man, to the spring. ^29

It happened, when he saw the ring, and the bracelets on his sister's hands, and when he heard the words of [[people/Rebekah|Rebekah]] his sister, saying, "This is what the man said to me," that he came to the man.  Behold, he was standing by the camels at the spring. ^30

He said, "Come in, you blessed of Yahweh.  Why do you stand outside? For I have prepared the house, and room for the camels." ^31

The man came into the house, and he unloaded the camels. He gave straw and provender for the camels, and water to wash his feet and the feet of the men who were with him. ^32

Food was set before him to eat, but he said, "I will not eat until I have told my message."  He said, "Speak on." ^33

He said, "I am [[people/Abram|Abraham]]'s servant. ^34

Yahweh has blessed my master greatly.  He has become great. He has given him flocks and herds, silver and gold, male servants and female servants, and camels and donkeys. ^35

[[people/Sarai|Sarah]], my master's wife, bore a son to my master when she was old. He has given all that he has to him. ^36

My master made me swear, saying, 'You shall not take a wife for my son of the daughters of the Canaanites, in whose land I live, ^37

but you shall go to my father's house, and to my relatives, and take a wife for my son.' ^38

I said to my master, 'What if the woman will not follow me?' ^39

He said to me, 'Yahweh, before whom I walk, will send his angel with you, and prosper your way.  You shall take a wife for my son of my relatives, and of my father's house. ^40

Then will you be clear from my oath, when you come to my relatives. If they don't give her to you, you shall be clear from my oath.' ^41

I came this day to the spring, and said, 'Yahweh, the God of my master Abraham, if now you do prosper my way which I go-- ^42

behold, I am standing by this spring of water.  Let it happen, that the maiden who comes forth to draw, to whom I will say, "Give me, I pray you, a little water from your pitcher to drink," ^43

and she will tell me, "Drink, and I will also draw for your camels,"--let her be the woman whom Yahweh has appointed for my master's son.' ^44

Before I had done speaking in my heart, behold, [[people/Rebekah|Rebekah]] came forth with her pitcher on her shoulder.  She went down to the spring, and drew.  I said to her, 'Please let me drink.' ^45

She hurried and let down her pitcher from her shoulder, and said, 'Drink, and I will also give your camels a drink.' So I drank, and she made the camels drink also. ^46

I asked her, and said, 'Whose daughter are you?'  She said, 'The daughter of [[people/Bethuel|Bethuel]], [[people/Nahor_2|Nahor]]'s son, whom [[people/Milcah|Milcah]] bore to him.' I put the ring on her nose, and the bracelets on her hands. ^47

I bowed my head, and worshiped Yahweh, and blessed Yahweh, the God of my master [[people/Abram|Abraham]], who had led me in the right way to take my master's brother's daughter for his son. ^48

Now if you will deal kindly and truly with my master, tell me. If not, tell me, that I may turn to the right hand, or to the left." ^49

Then [[people/Laban|Laban]] and [[people/Bethuel|Bethuel]] answered, "The thing proceeds from Yahweh. We can't speak to you bad or good. ^50

Behold, [[people/Rebekah|Rebekah]] is before you.  Take her, and go, and let her be your master's son's wife, as Yahweh has spoken." ^51

It happened that when [[people/Abram|Abraham]]'s servant heard their words, he bowed himself down to the earth to Yahweh. ^52

The servant brought forth jewels of silver, and jewels of gold, and clothing, and gave them to [[people/Rebekah|Rebekah]].  He also gave precious things to her brother and her mother. ^53

They ate and drank, he and the men who were with him, and stayed all night.  They rose up in the morning, and he said, "Send me away to my master." ^54

Her brother and her mother said, "Let the young lady stay with us a few days, at least ten.  After that she will go." ^55

He said to them, "Don't hinder me, seeing Yahweh has prospered my way.  Send me away that I may go to my master." ^56

They said, "We will call the young lady, and ask her." ^57

They called [[people/Rebekah|Rebekah]], and said to her, "Will you go with this man?" She said, "I will go." ^58

They sent away [[people/Rebekah|Rebekah]], their sister, with her nurse, [[people/Abram|Abraham]]'s servant, and his men. ^59

They blessed [[people/Rebekah|Rebekah]], and said to her, "Our sister, may you be the mother of thousands of ten thousands, and let your seed possess the gate of those who hate them." ^60

[[people/Rebekah|Rebekah]] arose with her ladies.  They rode on the camels, and followed the man.  The servant took Rebekah, and went his way. ^61

[[people/Isaac|Isaac]] came from the way of Beer Lahai Roi, for he lived in the land of the South. ^62

[[people/Isaac|Isaac]] went out to meditate in the field at the evening. He lifted up his eyes, and saw, and, behold, there were camels coming. ^63

[[people/Rebekah|Rebekah]] lifted up her eyes, and when she saw Isaac, she dismounted from the camel. ^64

She said to the servant, "Who is the man who is walking in the field to meet us?"  The servant said, "It is my master." She took her veil, and covered herself. ^65

The servant told [[people/Isaac|Isaac]] all the things that he had done. ^66

[[people/Isaac|Isaac]] brought her into his mother [[people/Sarai|Sarah]]'s tent, and took [[people/Rebekah|Rebekah]], and she became his wife.  He loved her. Isaac was comforted after his mother's death. ^67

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