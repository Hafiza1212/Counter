



let tergatedate = new Date("October 01 2025 00:00:00").getTime()
console.log(tergatedate)

    function timer(){
        //document.getElementById("counter").style.color = "#ff0000";
        let todaydate = new Date()
       
        let distance = tergatedate - todaydate
        
        
      
        let days = Math.floor(distance/1000/60/60/24)
        let hours = Math.floor(distance/1000/60/60)%24
        let minutes = Math.floor(distance/1000/60)%60
        let seconds = Math.floor(distance/1000)%60
        document.write(`${days}day ${hours}hour ${minutes}minute ${seconds}second           <br>`)
        
}
/*function timer(){
   
    let todaydate = new Date()
    
    let distance = tergatedate - todaydate

    let days = Math.floor(distance/1000/60/60/24)
    let hours = Math.floor(distance/1000/60/60)%24
    let minutes = Math.floor(distance/1000/60)%60
    let seconds = Math.floor(distance/1000)%60
    document.write(`${days}day ${hours}hour ${minutes}minute ${seconds}second           <br>`)
}*/

 

let stop=setInterval(() => {
    timer()   

},1000 );
setTimeout(()=>{
   clearInterval(stop)
    
},10000)
