function validataForm() {
    var x = document.forms["myform"]["fname"].value;
    if(x=="") {
        alert("name must be filled out ");
        return fales;
    }
    else  document.write("name sumbitted")
}