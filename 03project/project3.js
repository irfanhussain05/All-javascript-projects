const clock = document.querySelector("#clock")
setInterval(() => {   //setInterval(function(){},1000) is a JavaScript timer function.
    let date = new Date
    clock.innerHTML = date.toLocaleTimeString();
},1000)  //1000 milliseconds = 1 second 