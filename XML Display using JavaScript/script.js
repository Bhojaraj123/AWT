function loadXML() {
    fetch("books.xml")
    .then(response => response.text())
    .then(xmlData => {
        let parser = new DOMParser();
        let xml = parser.parseFromString(xmlData, "application/xml");

        let books = xml.getElementsByTagName("book");
        let output = "<ul>";

        for (let book of books) {
            let title = book.getElementsByTagName("title")[0].innerHTML;
            let author = book.getElementsByTagName("author")[0].innerHTML;
            let price = book.getElementsByTagName("price")[0].innerHTML;

            output += `<li><b>${title}</b> by ${author} — ₹${price}</li>`;
        }

        output += "</ul>";
        document.getElementById("output").innerHTML = output;
    });
}
