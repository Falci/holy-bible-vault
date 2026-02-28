---
type: person
person_id: Joktan_1
---
# Joktan 



## Relationships
 - [[books/Genesis/Genesis 10#^25|Genesis 10:25]]: son of [[Eber|Eber]] 
 - [[books/Genesis/Genesis 10#^26|Genesis 10:26]]: father of [[Almodad|Almodad]] 
 - [[books/Genesis/Genesis 10#^26|Genesis 10:26]]: father of [[Sheleph|Sheleph]] 
 - [[books/Genesis/Genesis 10#^26|Genesis 10:26]]: father of [[Hazarmaveth|Hazarmaveth]] 
 - [[books/Genesis/Genesis 10#^26|Genesis 10:26]]: father of [[Jerah|Jerah]] 
 - [[books/Genesis/Genesis 10#^27|Genesis 10:27]]: father of [[Hadoram|Hadoram]] 
 - [[books/Genesis/Genesis 10#^27|Genesis 10:27]]: father of [[Uzal|Uzal]] 
 - [[books/Genesis/Genesis 10#^27|Genesis 10:27]]: father of [[Diklah|Diklah]] 
 - [[books/Genesis/Genesis 10#^28|Genesis 10:28]]: father of [[Obal|Obal]] 
 - [[books/Genesis/Genesis 10#^28|Genesis 10:28]]: father of [[Abimael|Abimael]] 
 - [[books/Genesis/Genesis 10#^28|Genesis 10:28]]: father of [[Sheba_2|Sheba]] 
 - [[books/Genesis/Genesis 10#^29|Genesis 10:29]]: father of [[Ophir|Ophir]] 
 - [[books/Genesis/Genesis 10#^29|Genesis 10:29]]: father of [[Havilah_2|Havilah]] 
 - [[books/Genesis/Genesis 10#^29|Genesis 10:29]]: father of [[Jobab|Jobab]] 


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