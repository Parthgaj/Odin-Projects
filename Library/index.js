const myLibrary = [
    {title:"Sweetness of Water", author:"Nathan harris", haveRead:true, id:"101"},
    {title:"Six of Crows", author:"Leigh Bardugo", haveRead:true, id:"102"},
    {title:"The Castle", author:"Franz kafka", haveRead:false, id:"103"}
];
display();

// const Book1 = new Book("Sweetness of Water", "Nathan harris", true)
// const Book2 = new Book("Six of Crows", "Leigh Bardugo", true)
// const Book3 = new Book("The Castle", "Franz kafka", false)

function Book(title, author, haveRead, id){
    this.title = title;
    this.author = author;
    this.haveRead = haveRead;
    this.id = id;
}
    //prevent form from submiting
document.getElementById("SubmitBtn").addEventListener("click", addBookTolibrary);

//detect delete
// document.getElementById("delete").addEventListener("click", removeItem)

function removeItem(uniqueKey){
    
    const index = myLibrary.findIndex(e => e.id == uniqueKey)
    myLibrary.splice(index, 1);
    display();
}

function addBookTolibrary(event){
    console.log("enter add");
    let title = document.getElementById("title").value;
    let author = document.getElementById("author").value;
    let haveRead = document.getElementById("haveRead").value;
    let id = crypto.randomUUID();

    let book = new Book(title, author, haveRead, id);
    myLibrary.push(book);
    display();

    //hide form after adding
    document.getElementById("newBookForm").style.display = "none"

    //prevent form from submiting
    event.preventDefault();
}

function display(){
        let displayLib = document.getElementById("displayLib");
        displayLib.style.display = "contents"
        let div = document.getElementById("displayLib");
        div.innerHTML = "";
        myLibrary.forEach(book => {
        // console.log(book)
        
        let item = document.createElement("div");
        item.innerHTML = `
                        <p><strong>Title:</strong> ${book.title}</p>
                        <p><strong>Author:</strong> ${book.author}</p>
                        <p><strong>Read:</strong> ${book.haveRead ? "Yes" : "No"}</p>
                        <button onclick="removeItem('${book.id}')">X</button>
                        <hr>
                        `
        div.appendChild(item)
    })
}

function displayForm(){
    let form = document.getElementById("newBookForm");
    form.style.display = "contents";
}