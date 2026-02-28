---
type: person
person_id: Elisheba_1
---
# Elisheba 

## Tribe
Judah


## Relationships
 - [[books/Exodus/Exodus 6#^23|Exodus 6:23]]: wife of [[Aaron|Aaron]] 
 - [[books/Exodus/Exodus 6#^23|Exodus 6:23]]: daughter of [[Amminadab|Amminadab]] 
 - [[books/Exodus/Exodus 6#^23|Exodus 6:23]]: sister of [[Nahshon|Nahshon]] 
 - [[books/Exodus/Exodus 6#^23|Exodus 6:23]]: mother of [[Nadab|Nadab]] 
 - [[books/Exodus/Exodus 6#^23|Exodus 6:23]]: mother of [[Abihu|Abihu]] 
 - [[books/Exodus/Exodus 6#^23|Exodus 6:23]]: mother of [[Eleazar|Eleazar]] 
 - [[books/Exodus/Exodus 6#^23|Exodus 6:23]]: mother of [[Ithamar|Ithamar]] 
 - [[books/Acts/Acts 23#^2|Acts 23:2]]: ancestor of [[Ananias_3|Ananias]] 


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