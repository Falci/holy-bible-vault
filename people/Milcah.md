---
type: person
person_id: Milcah_1
---
# Milcah 



## Relationships
 - [[books/Genesis/Genesis 11#^29|Genesis 11:29]]: wife of [[Nahor_2|Nahor]] 
 - [[books/Genesis/Genesis 11#^29|Genesis 11:29]]: daughter of [[Haran|Haran]] 
 - [[books/Genesis/Genesis 22#^21|Genesis 22:21]]: mother of [[Uz_2|Uz]] 
 - [[books/Genesis/Genesis 22#^21|Genesis 22:21]]: mother of [[Buz|Buz]] 
 - [[books/Genesis/Genesis 22#^21|Genesis 22:21]]: mother of [[Kemuel|Kemuel]] 
 - [[books/Genesis/Genesis 22#^22|Genesis 22:22]]: mother of [[Chesed|Chesed]] 
 - [[books/Genesis/Genesis 22#^22|Genesis 22:22]]: mother of [[Hazo|Hazo]] 
 - [[books/Genesis/Genesis 22#^22|Genesis 22:22]]: mother of [[Pildash|Pildash]] 
 - [[books/Genesis/Genesis 22#^22|Genesis 22:22]]: mother of [[Jidlaph|Jidlaph]] 
 - [[books/Genesis/Genesis 22#^22|Genesis 22:22]]: mother of [[Bethuel|Bethuel]] 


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