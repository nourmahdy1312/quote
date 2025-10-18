var qoutes = [
    {
        quoteName : "The best revenge is massive success." ,
        authorName : "--Frank Sinatra" ,
    } ,
    {
        quoteName : "Do not take life too seriously. You will not get out alive." ,
        authorName : "--Elbert Hubbard" ,
    } ,
    {
        quoteName : "Resentment is like drinking poison and waiting for your enemies to die." ,
        authorName : "--Nelson Mandela" ,
    } ,
    {
        quoteName : "You miss 100% of the shots you don't take." ,
        authorName :  "--Wayne Gretzy" ,
    },
    {
        quoteName : "It's not what happens to you, but how you react to it that matters." ,
        authorName :  "--Epictetus" ,
    },

];

var quote = document.getElementById("quoteName");
var author = document.getElementById("authorName");
var lastIndex;

function infoQuote(){
    do{
        var randomIndex = Math.floor(Math.random() * qoutes.length);
    }while(lastIndex === randomIndex);

    lastIndex = randomIndex;
    console.log(randomIndex);
    
    
    quote.innerHTML = qoutes[randomIndex].quoteName;
    author.innerHTML = qoutes[randomIndex].authorName;
}