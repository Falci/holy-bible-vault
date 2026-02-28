---
type: chapter
book: Genesis 
book_id: 1 
chapter: 17
verses: 27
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
## Chapter 17
When [[people/Abram|Abram]] was ninety-nine years old, Yahweh appeared to Abram, and said to him, "I am [[people/YHVH|God Almighty]].  Walk before me, and be blameless. ^1

I will make my covenant between me and you, and will multiply you exceedingly." ^2

[[people/Abram|Abram]] fell on his face.  [[people/YHVH|God]] talked with him, saying, ^3

"As for me, behold, my covenant is with you.  You will be the father of a multitude of nations. ^4

Neither will your name any more be called [[people/Abram|Abram]], but your name will be [[people/Abram|Abraham]]; for I have made you the father of a multitude of nations. ^5

I will make you exceedingly fruitful, and I will make nations of you. Kings will come out of you. ^6

I will establish my covenant between me and you and your seed after you throughout their generations for an everlasting covenant, to be a [[people/YHVH|God]] to you and to your seed after you. ^7

I will give to you, and to your seed after you, the land where you are traveling, all the land of Canaan, for an everlasting possession.  I will be their [[people/YHVH|God]]." ^8

[[people/YHVH|God]] said to [[people/Abram|Abraham]], "As for you, you will keep my covenant, you and your seed after you throughout their generations. ^9

This is my covenant, which you shall keep, between me and you and your seed after you.  Every male among you shall be circumcised. ^10

You shall be circumcised in the flesh of your foreskin. It will be a token of the covenant between me and you. ^11

He who is eight days old will be circumcised among you, every male throughout your generations, he who is born in the house, or bought with money from any foreigner who is not of your seed. ^12

He who is born in your house, and he who is bought with your money, must be circumcised.  My covenant will be in your flesh for an everlasting covenant. ^13

The uncircumcised male who is not circumcised in the flesh of his foreskin, that soul shall be cut off from his people. He has broken my covenant." ^14

[[people/YHVH|God]] said to [[people/Abram|Abraham]], "As for [[people/Sarai|Sarai]] your wife, you shall not call her name Sarai, but her name will be [[people/Sarai|Sarah]]. ^15

I will bless her, and moreover I will give you a son by her. Yes, I will bless her, and she will be a mother of nations. Kings of peoples will come from her." ^16

Then [[people/Abram|Abraham]] fell on his face, and laughed, and said in his heart, "Will a child be born to him who is one hundred years old? Will [[people/Sarai|Sarah]], who is ninety years old, give birth?" ^17

[[people/Abram|Abraham]] said to [[people/YHVH|God]], "Oh that [[people/Ishmael|Ishmael]] might live before you!" ^18

[[people/YHVH|God]] said, "No, but [[people/Sarai|Sarah]], your wife, will bear you a son. You shall call his name [[people/Isaac|Isaac]].{Isaac means "he laughs."} I will establish my covenant with him for an everlasting covenant for his seed after him. ^19

As for [[people/Ishmael|Ishmael]], I have heard you.  Behold, I have blessed him, and will make him fruitful, and will multiply him exceedingly. He will become the father of twelve princes, and I will make him a great nation. ^20

But my covenant I establish with [[people/Isaac|Isaac]], whom [[people/Sarai|Sarah]] will bear to you at this set time next year." ^21

When he finished talking with him, [[people/YHVH|God]] went up from [[people/Abram|Abraham]]. ^22

[[people/Abram|Abraham]] took [[people/Ishmael|Ishmael]] his son, all who were born in his house, and all who were bought with his money; every male among the men of Abraham's house, and circumcised the flesh of their foreskin in the same day, as [[people/YHVH|God]] had said to him. ^23

[[people/Abram|Abraham]] was ninety-nine years old, when he was circumcised in the flesh of his foreskin. ^24

[[people/Ishmael|Ishmael]], his son, was thirteen years old when he was circumcised in the flesh of his foreskin. ^25

In the same day both [[people/Abram|Abraham]] and [[people/Ishmael|Ishmael]], his son, were circumcised. ^26

All the men of his house, those born in the house, and those bought with money of a foreigner, were circumcised with him. ^27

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