const myLibrary = [
    {title:"Sweetness of Water", author:"Nathan harris", haveRead:true, id:"101"},
    {title:"Six of Crows", author:"Leigh Bardugo", haveRead:true, id:"102"},
    {title:"The Castle", author:"Franz kafka", haveRead:false, id:"103"}
];

function Book(title, author, haveRead, id){
    this.title = title;
    this.author = author;
    this.haveRead = haveRead;
    this.id = id;
}

    //prevent form from submiting
document.getElementById("SubmitBtn").addEventListener("click", addBookTolibrary);

function removeItem(uniqueKey){
    
    const index = myLibrary.findIndex(e => e.id == uniqueKey)
    myLibrary.splice(index, 1);
    display();
}
// function changeRead(uniqueKey){

    
//     const index = myLibrary.findIndex(e => e.id == uniqueKey);
//     if (myLibrary[index].haveRead === true){
//         myLibrary[index].haveRead = false;
//     }
//     else{
//         myLibrary[index].haveRead = true;
//     }
//         console.log("chanegRead");
//         display();
// }

function addBookTolibrary(event){

    let title = document.getElementById("title").value.trim();
    let author = document.getElementById("author").value.trim();
    let haveRead = document.getElementById("haveRead").checked;
    let id = crypto.randomUUID();
    console.log(haveRead)

    if (title === "" || author === "") {
        alert("Please fill in both fields!");
        return;
    }
    else{
        let book = new Book(title, author, haveRead, id);
        myLibrary.push(book);
        display();

        //hide form after adding
        document.getElementById("newBookForm").style.display = "none"
    }

    

    //prevent form from submiting
    event.preventDefault();
}
function display(){
        let displayLib = document.getElementById("displayLib");
        displayLib.style.display = "contents"
        let div = document.getElementById("displayLib");
        div.innerHTML = "";
        myLibrary.forEach(book => {
        
        let item = document.createElement("div");
        item.innerHTML = `
                        <p><strong>Title:</strong> ${book.title}</p>
                        <p><strong>Author:</strong> ${book.author}</p>
                        <p><strong>Read:</strong> ${book.haveRead ? "Yes" : "No"}</p>
                            <button onclick="removeItem('${book.id}')">X</button>
                            <button onclick="toggleRead('${book.id}')">change Read</button>
                        <hr>
                        `
        div.appendChild(item);
    })
}

Book.prototype.toggleRead = function (){
    
}



function displayForm(){
    let form = document.getElementById("newBookForm");
    form.style.display = "contents";
}

function toggleRead(uniqueKey){
    const key = myLibrary.findIndex(e => e.id == uniqueKey);
    myLibrary[key].haveRead = !myLibrary[key].haveRead;
    display();
}