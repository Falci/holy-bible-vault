---
type: chapter
book: Revelation 
book_id: 66 
chapter: 13
verses: 18
---
# Revelation 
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
## Chapter 13
Then I stood on the sand of the sea.  I saw a beast coming up out of the sea, having ten horns and seven heads. On his horns were ten crowns, and on his heads, blasphemous names. ^1

The beast which I saw was like a leopard, and his feet were like those of a bear, and his mouth like the mouth of a lion. The dragon gave him his power, his throne, and great authority. ^2

One of his heads looked like it had been wounded fatally. His fatal wound was healed, and the whole earth marveled at the beast. ^3

They worshiped the dragon, because he gave his authority to the beast, and they worshiped the beast, saying, "Who is like the beast? Who is able to make war with him?" ^4

A mouth speaking great things and blasphemy was given to him. Authority to make war for forty-two months was given to him. ^5

He opened his mouth for blasphemy against [[people/YHVH|God]], to blaspheme his name, and his dwelling, those who dwell in heaven. ^6

It was given to him to make war with the saints, and to overcome them.  Authority over every tribe, people, language, and nation was given to him. ^7

All who dwell on the earth will worship him, everyone whose name has not been written from the foundation of the world in the book of life of the [[people/YHVH|Lamb]] who has been killed. ^8

If anyone has an ear, let him hear. ^9

If anyone has captivity, he will go.  If anyone is with the sword, he must be killed.{TR reads "If anyone leads into captivity, into captivity he goes.  If anyone will kill with the sword, he must be killed with a sword."  instead of "If anyone has captivity, he goes away.  If anyone is with the sword, he must be killed."} Here is the endurance and the faith of the saints. ^10

I saw another beast coming up out of the earth. He had two horns like a lamb, and he spoke like a dragon. ^11

He exercises all the authority of the first beast in his presence. He makes the earth and those who dwell in it to worship the first beast, whose fatal wound was healed. ^12

He performs great signs, even making fire come down out of the sky to the earth in the sight of people. ^13

He deceives my own people who dwell on the earth because of the signs he was granted to do in front of the beast; saying to those who dwell on the earth, that they should make an image to the beast who had the sword wound and lived. ^14

It was given to him to give breath to it, to the image of the beast, that the image of the beast should both speak, and cause as many as wouldn't worship the image of the beast to be killed. ^15

He causes all, the small and the great, the rich and the poor, and the free and the slave, to be given marks on their right hands, or on their foreheads; ^16

and that no one would be able to buy or to sell, unless he has that mark, the name of the beast or the number of his name. ^17

Here is wisdom.  He who has understanding, let him calculate the number of the beast, for it is the number of a man. His number is six hundred sixty-six. ^18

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