---
type: person
person_id: Eleazar_1
---
# Eleazar 

## Tribe
Levi


## Relationships
 - [[books/Exodus/Exodus 6#^23|Exodus 6:23]]: son of [[Aaron|Aaron]] 
 - [[books/Exodus/Exodus 6#^23|Exodus 6:23]]: son of [[Elisheba|Elisheba]] 
 - [[books/Exodus/Exodus 6#^25|Exodus 6:25]]: father of [[Phinehas|Phinehas]] 
 - [[books/1 Chronicles/1 Chronicles 24#^7|1 Chronicles 24:7]]: ancestor of [[Jehoiarib_2|Jehoiarib]] 
 - [[books/1 Chronicles/1 Chronicles 24#^8|1 Chronicles 24:8]]: ancestor of [[Harim|Harim]] 
 - [[books/1 Chronicles/1 Chronicles 24#^9|1 Chronicles 24:9]]: ancestor of [[Malchijah_3|Malchijah]] 
 - [[books/1 Chronicles/1 Chronicles 24#^10|1 Chronicles 24:10]]: ancestor of [[Hakkoz|Hakkoz]] 
 - [[books/1 Chronicles/1 Chronicles 24#^11|1 Chronicles 24:11]]: ancestor of [[Jeshua|Jeshua]] 
 - [[books/1 Chronicles/1 Chronicles 24#^12|1 Chronicles 24:12]]: ancestor of [[Eliashib_2|Eliashib]] 
 - [[books/1 Chronicles/1 Chronicles 24#^13|1 Chronicles 24:13]]: ancestor of [[Huppah|Huppah]] 
 - [[books/1 Chronicles/1 Chronicles 24#^14|1 Chronicles 24:14]]: ancestor of [[Bilgah|Bilgah]] 
 - [[books/1 Chronicles/1 Chronicles 24#^15|1 Chronicles 24:15]]: ancestor of [[Hezir|Hezir]] 
 - [[books/1 Chronicles/1 Chronicles 24#^16|1 Chronicles 24:16]]: ancestor of [[Pethahiah|Pethahiah]] 
 - [[books/1 Chronicles/1 Chronicles 24#^17|1 Chronicles 24:17]]: ancestor of [[Jachin_3|Jachin]] 
 - [[books/1 Chronicles/1 Chronicles 24#^18|1 Chronicles 24:18]]: ancestor of [[Delaiah_2|Delaiah]] 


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