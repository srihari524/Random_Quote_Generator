const quotes=[
    {text:"Be yourself; everyone else is already taken.",author:"― Oscar Wilde"},
    {text:"So many books, so little time.",author:"― Frank Zappa"},
    {text:"Be the change that you wish to see in the world.",author:"― Mahatma Gandhi"},
    {text:"A room without books is like a body without a soul.",author:"― Marcus Tullius Cicero"}
]
function GenerateQuote(){
    let idx=parseInt(Math.random()*quotes.length);
    document.getElementById("quote").textContent=quotes[idx].text;
    document.getElementById("author").textContent=quotes[idx].author;
}
// Add Event Listener
document.querySelector("button").addEventListener("click",GenerateQuote);