var grade = +prompt("Enter your grade")
if(grade >= 0 && grade <= 100){
    if(grade < 50 ){
    console.log("انت ساقط يبني")
    }
    else {
        if(grade <= 65){
            console.log("يدوبك عديت")
        }
        else{
            if( grade <= 85)
            {
                console.log("عاش عليك")
            }
            else{
                console.log("GG")
            }
        }
        
    }
}
else{
    console.log("invalid data")
}