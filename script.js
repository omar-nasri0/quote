let url ="https://api.api-ninjas.com/v1/quotes";
let Key = 'eR6xS/dmPlaCYn7CZ6RUMQ==rBZKT9r5WcM5OEKq';
let btn = document.querySelector('.btn');
let tweet = document.querySelector('.tweet');
let quote = document.querySelector('.quote');
let author = document.querySelector('.author');
async function getData(){
    try{
        let res = await fetch(url,{
            method:"GET",
            headers:{
                "X-Api-Key":`${Key}`
            }
        });
        let data = await res.json();
        author.textContent = data[0].author
    quote.textContent  = data[0].quote
        console.log(data);
    }catch(err){
        console.log(err)
    }}
    getData()
btn.addEventListener('click' ,async function getData(){
    try{
        let res = await fetch(url,{
            method:"GET",
            headers:{
                "X-Api-Key":`${Key}`
            }
        });
        let data = await res.json();
        author.textContent = data[0].author
    quote.textContent  = data[0].quote
        console.log(data);
    }catch(err){
        console.log(err)
    }},
    )
    tweet.addEventListener('click' , function tweet() {
        window.open("https://twitter.com/intent/tweet?text=Hello%20world" , "tweet Window" , "width=600" , "height =300");
    })
   

