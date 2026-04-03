var btn1 = document.querySelectorAll(".btn1 .nums")
var operation = document.querySelectorAll(".btn1 .operation")
var equal = document.querySelector(".btn1 .equal")
var inp = document.getElementById("inp")
var cl = document.getElementById("cl")
var arr=[]
var btnnum = ""

cl.onclick = function(){
    location.reload()
}





btn1.forEach(function(btnn){
    btnn.onclick=function(){
 inp.value += btnn.value
 btnnum += btnn.value
 console.log(btnnum)
 
 


    
       

    }
 
})



    operation.forEach(function(oper){
    oper.onclick=function(){
        if(arr.length == 0){

        
         arr.push(Number(btnnum))
         console.log(arr)
         btnnum = ""
       inp.value += oper.value
       arr.push(oper.value)
       console.log(arr)
       
        }
        else{
             inp.value += oper.value
              arr.push(oper.value)
               console.log(arr)

        }
    }


})



var sum = 0
var sub = 0
var multi = 1
var div = 1
var modlus = 0
equal.onclick=function(){
       arr.push(Number(btnnum))
         console.log(arr)
         btnnum = ""
   
    if(arr.includes("+")){

        console.log("yes")
        for(var i=0;i<arr.length;i++){
            if(typeof arr[i] == "number")
            {
                
                sum += arr[i]
            
            }
    
        }
         console.log(sum)
            inp.value =sum
            arr=[]
            arr.push(sum)
            console.log(arr)
            sum = 0
          
    }
    else if(arr.includes("-")){
       var indexx = arr.indexOf("-")
        arr.splice(indexx,1)
        console.log(arr)
       sub = arr[0]-arr[1]
          
         console.log(sub)
            inp.value =sub
              arr=[]
              arr.push(sub)
            console.log(arr)


    }

     else if(arr.includes("*")){
          
        for(var i=0;i<arr.length;i++){
            if(typeof arr[i] == "number")
            {
                
                multi *= arr[i]
            
            }
    
        }
         console.log(multi)
            inp.value = multi
              arr=[]
              arr.push(multi)
            console.log(arr)
            multi = 1

    }

    
     else if(arr.includes("/")){
        var indx = arr.indexOf("/")
        arr.splice(indx,1)

          
        
                
                div = arr[0]/arr[1]
            
       
         console.log(div)
            inp.value =div
               arr=[]
              arr.push(div)
            console.log(arr)
            div = 1
          

    }

     
     else if(arr.includes("%")){
        var indx2 = arr.indexOf("%")
        arr.splice(indx2,1)
                
                modlus = arr[0] % arr[1]
        
         console.log(modlus)
            inp.value = modlus
            arr=[]
              arr.push(modlus)
            console.log(arr)
            modlus = 0

    }

    else{
        inp.value = 0
    }
}

