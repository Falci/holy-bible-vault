---
type: chapter
book: Judges 
book_id: 7 
chapter: 18
verses: 31
---
# Judges 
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
In those days there was no king in [[people/Jacob|Israel]]:  and in those days the tribe of the Danites sought them an inheritance to dwell in; for to that day [their] inheritance had not fallen to them among the tribes of Israel. ^1

The children of [[people/Dan|Dan]] sent of their family five men from their whole number, men of valor, from Zorah, and from Eshtaol, to spy out the land, and to search it; and they said to them, Go, search the land.  They came to the hill country of Ephraim, to the house of [[people/Micah|Micah]], and lodged there. ^2

When they were by the house of [[people/Micah|Micah]], they knew the voice of the young man the Levite; and they turned aside there, and said to him, Who brought you here? and what do you in this place? and what have you here? ^3

He said to them, Thus and thus has [[people/Micah|Micah]] dealt with me, and he has hired me, and I am become his priest. ^4

They said to him, Ask counsel, we pray you, of [[people/YHVH|God]], that we may know whether our way which we go shall be prosperous. ^5

The priest said to them, Go in peace:  before Yahweh is your way wherein you go. ^6

Then the five men departed, and came to Laish, and saw the people who were therein, how they lived in security, after the manner of the Sidonians, quiet and secure; for there was none in the land, possessing authority, that might put [them] to shame in anything, and they were far from the Sidonians, and had no dealings with any man. ^7

They came to their brothers to Zorah and Eshtaol: and their brothers said to them, What [say] you? ^8

They said, Arise, and let us go up against them; for we have seen the land, and behold, it is very good: and are you still? don't be slothful to go and to enter in to possess the land. ^9

When you go, you shall come to a people secure, and the land is large; for [[people/YHVH|God]] has given it into your hand, a place where there is no want of anything that is in the earth. ^10

There set forth from there of the family of the Danites, out of Zorah and out of Eshtaol, six hundred men girt with weapons of war. ^11

They went up, and encamped in Kiriath Jearim, in Judah: therefore they called that place Mahaneh Dan, to this day; behold, it is behind Kiriath Jearim. ^12

They passed there to the hill country of Ephraim, and came to the house of [[people/Micah|Micah]]. ^13

Then the five men who went to spy out the country of Laish answered, and said to their brothers, Do you know that there is in these houses an ephod, and teraphim, and an engraved image, and a molten image? now therefore consider what you have to do. ^14

They turned aside there, and came to the house of the young man the Levite, even to the house of [[people/Micah|Micah]], and asked him of his welfare. ^15

The six hundred men girt with their weapons of war, who were of the children of [[people/Dan|Dan]], stood by the entrance of the gate. ^16

The five men who went to spy out the land went up, and came in there, and took the engraved image, and the ephod, and the teraphim, and the molten image:  and the priest stood by the entrance of the gate with the six hundred men girt with weapons of war. ^17

When these went into [[people/Micah|Micah]]'s house, and fetched the engraved image, the ephod, and the teraphim, and the molten image, the priest said to them, What do you? ^18

They said to him, Hold your peace, lay your hand on your mouth, and go with us, and be to us a father and a priest: is it better for you to be priest to the house of one man, or to be priest to a tribe and a family in Israel? ^19

The priest's heart was glad, and he took the ephod, and the teraphim, and the engraved image, and went in the midst of the people. ^20

So they turned and departed, and put the little ones and the livestock and the goods before them. ^21

When they were a good way from the house of [[people/Micah|Micah]], the men who were in the houses near to Micah's house were gathered together, and overtook the children of [[people/Dan|Dan]]. ^22

They cried to the children of [[people/Dan|Dan]].  They turned their faces, and said to [[people/Micah|Micah]], What ails you, that you come with such a company? ^23

He said, you have taken away my gods which I made, and the priest, and are gone away, and what have I more? and how then say you to me, What ails you? ^24

The children of [[people/Dan|Dan]] said to him, "Don't let your voice be heard among us, lest angry fellows fall on you, and you lose your life, with the lives of your household." ^25

The children of [[people/Dan|Dan]] went their way:  and when [[people/Micah|Micah]] saw that they were too strong for him, he turned and went back to his house. ^26

They took that which [[people/Micah|Micah]] had made, and the priest whom he had, and came to Laish, to a people quiet and secure, and struck them with the edge of the sword; and they burnt the city with fire. ^27

There was no deliverer, because it was far from Sidon, and they had no dealings with any man; and it was in the valley that lies by Beth Rehob.  They built the city, and lived therein. ^28

They called the name of the city Dan, after the name of Dan their father, who was born to Israel:  however the name of the city was Laish at the first. ^29

The children of [[people/Dan|Dan]] set up for themselves the engraved image: and [[people/Jonathan|Jonathan]], the son of [[people/Gershom_2|Gershom]], the son of Moses, he and his sons were priests to the tribe of the Danites until the day of the captivity of the land. ^30

So they set them up [[people/Micah|Micah]]'s engraved image which he made, all the time that the house of [[people/YHVH|God]] was in Shiloh. ^31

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