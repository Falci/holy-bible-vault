---
type: chapter
book: Exodus 
book_id: 2 
chapter: 21
verses: 36
---
# Exodus 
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
## Chapter 21
"Now these are the ordinances which you shall set before them. ^1

"If you buy a Hebrew servant, he shall serve six years and in the seventh he shall go out free without paying anything. ^2

If he comes in by himself, he shall go out by himself. If he is married, then his wife shall go out with him. ^3

If his master gives him a wife and she bears him sons or daughters, the wife and her children shall be her master's, and he shall go out by himself. ^4

But if the servant shall plainly say, 'I love my master, my wife, and my children.  I will not go out free;' ^5

then his master shall bring him to [[people/YHVH|God]], and shall bring him to the door or to the doorpost, and his master shall bore his ear through with an awl, and he shall serve him for ever. ^6

"If a man sells his daughter to be a female servant, she shall not go out as the male servants do. ^7

If she doesn't please her master, who has married her to himself, then he shall let her be redeemed. He shall have no right to sell her to a foreign people, seeing he has dealt deceitfully with her. ^8

If he marries her to his son, he shall deal with her after the manner of daughters. ^9

If he takes another wife to himself, he shall not diminish her food, her clothing, and her marital rights. ^10

If he doesn't do these three things for her, she may go free without paying any money. ^11

"One who strikes a man so that he dies shall surely be put to death, ^12

but not if it is unintentional, but [[people/YHVH|God]] allows it to happen: then I will appoint you a place where he shall flee. ^13

If a man schemes and comes presumptuously on his neighbor to kill him, you shall take him from my altar, that he may die. ^14

"Anyone who attacks his father or his mother shall be surely put to death. ^15

"Anyone who kidnaps someone and sells him, or if he is found in his hand, he shall surely be put to death. ^16

"Anyone who curses his father or his mother shall surely be put to death. ^17

"If men quarrel and one strikes the other with a stone, or with his fist, and he doesn't die, but is confined to bed; ^18

if he rises again and walks around with his staff, then he who struck him shall be cleared:  only he shall pay for the loss of his time, and shall provide for his healing until he is thoroughly healed. ^19

"If a man strikes his servant or his maid with a rod, and he dies under his hand, he shall surely be punished. ^20

Notwithstanding, if he gets up after a day or two, he shall not be punished, for he is his property. ^21

"If men fight and hurt a pregnant woman so that she gives birth prematurely, and yet no harm follows, he shall be surely fined as much as the woman's husband demands and the judges allow. ^22

But if any harm follows, then you must take life for life, ^23

eye for eye, tooth for tooth, hand for hand, foot for foot, ^24

burning for burning, wound for wound, and bruise for bruise. ^25

"If a man strikes his servant's eye, or his maid's eye, and destroys it, he shall let him go free for his eye's sake. ^26

If he strikes out his male servant's tooth, or his female servant's tooth, he shall let him go free for his tooth's sake. ^27

"If a bull gores a man or a woman to death, the bull shall surely be stoned, and its flesh shall not be eaten; but the owner of the bull shall not be held responsible. ^28

But if the bull had a habit of goring in the past, and it has been testified to its owner, and he has not kept it in, but it has killed a man or a woman, the bull shall be stoned, and its owner shall also be put to death. ^29

If a ransom is laid on him, then he shall give for the redemption of his life whatever is laid on him. ^30

Whether it has gored a son or has gored a daughter, according to this judgment it shall be done to him. ^31

If the bull gores a male servant or a female servant, thirty shekels of silver shall be given to their master, and the ox shall be stoned. ^32

"If a man opens a pit, or if a man digs a pit and doesn't cover it, and a bull or a donkey falls into it, ^33

the owner of the pit shall make it good.  He shall give money to its owner, and the dead animal shall be his. ^34

"If one man's bull injures another's, so that it dies, then they shall sell the live bull, and divide its price; and they shall also divide the dead animal. ^35

Or if it is known that the bull was in the habit of goring in the past, and its owner has not kept it in, he shall surely pay bull for bull, and the dead animal shall be his own. ^36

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