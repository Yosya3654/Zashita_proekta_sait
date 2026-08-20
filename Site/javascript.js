function Check() {
    const password = document.getElementById("txtarea");
    const difftext = document.getElementById("h2-1");
    const textarea = document.querySelector('textarea');

    if (password.value.length <= 4) {
        difftext.textContent = "Сложность пароля: Крайне ненадежный";
    }
    else if(password.value.length > 4 && password.value.length <= 8){
        difftext.textContent = "Сложность пароля: Ненадежный";
    }
    else if(password.value.length > 8 && password.value.length <= 12){
        difftext.textContent = "Сложность пароля: Надежный";
    }
    else if(password.value.length > 12){
        difftext.textContent = "Сложность пароля: Абсолютно надежный";
    }
}