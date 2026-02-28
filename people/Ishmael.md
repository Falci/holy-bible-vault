---
type: person
person_id: Ishmael_1
---
# Ishmael 



## Relationships
 - [[books/Genesis/Genesis 16#^16|Genesis 16:16]]: son of [[Abram|Abram]] 
 - [[books/Genesis/Genesis 16#^16|Genesis 16:16]]: son of [[Hagar|Hagar]] 
 - [[books/Genesis/Genesis 25#^13|Genesis 25:13]]: father of [[Nebaioth|Nebaioth]] 
 - [[books/Genesis/Genesis 25#^13|Genesis 25:13]]: father of [[Kedar|Kedar]] 
 - [[books/Genesis/Genesis 25#^13|Genesis 25:13]]: father of [[Adbeel|Adbeel]] 
 - [[books/Genesis/Genesis 25#^13|Genesis 25:13]]: father of [[Mibsam|Mibsam]] 
 - [[books/Genesis/Genesis 25#^14|Genesis 25:14]]: father of [[Mishma|Mishma]] 
 - [[books/Genesis/Genesis 25#^14|Genesis 25:14]]: father of [[Dumah|Dumah]] 
 - [[books/Genesis/Genesis 25#^14|Genesis 25:14]]: father of [[Massa|Massa]] 
 - [[books/Genesis/Genesis 25#^15|Genesis 25:15]]: father of [[Hadad|Hadad]] 
 - [[books/Genesis/Genesis 25#^15|Genesis 25:15]]: father of [[Tema|Tema]] 
 - [[books/Genesis/Genesis 25#^15|Genesis 25:15]]: father of [[Jetur|Jetur]] 
 - [[books/Genesis/Genesis 25#^15|Genesis 25:15]]: father of [[Naphish|Naphish]] 
 - [[books/Genesis/Genesis 25#^15|Genesis 25:15]]: father of [[Kedemah|Kedemah]] 
 - [[books/Genesis/Genesis 28#^9|Genesis 28:9]]: father of [[Mahalath|Mahalath]] 
 - [[books/1 Chronicles/1 Chronicles 27#^30|1 Chronicles 27:30]]: ancestor of [[Obil|Obil]] 


```dataviewjs
const currentPath = dv.current().file.path;
const chapters = dv.pages().where(p => p.type === "chapter");
let results = [];

for (let p of chapters) {
    // Load the actual text content of the chapter file
    const content = await dv.io.load(p.file.path);
    const lines = content.split('\n');

    // Find the line that links to the current file
    const matchingLine = lines.find(line => line.includes(`[[${currentPath.replace('.md', '')}`) || line.includes(`${p.file.outlinks.find(ol => ol.path === currentPath)?.display}]]`));

    if (matchingLine) {
        // Extract the anchor (the block ID after the ^)
        const anchorMatch = matchingLine.match(/\^(\d+)/);
        const anchor = anchorMatch ? anchorMatch[1] : "";
        
        // Construct display: "Exodus 2:5"
        const display = `${p.book} ${p.chapter}${anchor ? ":" + anchor : ""}`;
        
        // Link to the block: [[Exodus 2#^5|Exodus 2:5]]
        results.push(dv.fileLink(`${p.file.name}#^${anchor}`, false, display));
    }
}

dv.header(2, 'Mention in verses:')
if (results.length > 0) {
    dv.list(results);
} else {
	dv.paragraph('No verses found')
}
```