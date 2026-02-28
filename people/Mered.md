---
type: person
person_id: Mered_1
---
# Mered 

## Tribe
Judah


## Relationships
 - [[books/1 Chronicles/1 Chronicles 4#^17|1 Chronicles 4:17]]: son of [[Ezrah|Ezrah]] 
 - [[books/1 Chronicles/1 Chronicles 4#^17|1 Chronicles 4:17]]: husband of [[Bithia|Bithia]] 
 - [[books/1 Chronicles/1 Chronicles 4#^17|1 Chronicles 4:17]]: father of [[Miriam_2|Miriam]] 
 - [[books/1 Chronicles/1 Chronicles 4#^17|1 Chronicles 4:17]]: father of [[Shammai_3|Shammai]] 
 - [[books/1 Chronicles/1 Chronicles 4#^17|1 Chronicles 4:17]]: father of [[Ishbah|Ishbah]] 
 - [[books/1 Chronicles/1 Chronicles 4#^18|1 Chronicles 4:18]]: father of [[Jered|Jered]] 
 - [[books/1 Chronicles/1 Chronicles 4#^18|1 Chronicles 4:18]]: father of [[Heber_3|Heber]] 
 - [[books/1 Chronicles/1 Chronicles 4#^18|1 Chronicles 4:18]]: father of [[Jekuthiel|Jekuthiel]] 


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