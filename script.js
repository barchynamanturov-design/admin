function checkGrade(){
    let osenka =prompt(`напеши код или волшебно слоао?`)
    if(osenka ==8899){
        alert(`краш!🏆`)
    }else if (osenka == `admin`){
        alert(`привет админ!`)
    }else{
        alert(`не правильно!`)
    }
}
checkGrade()