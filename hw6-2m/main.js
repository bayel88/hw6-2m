let age = prompt("Введите ваш возраст:");

if (age === null) {
    alert("Вы отменили ввод");
} else if (age.trim() === "") {
    alert("Вы ничего не ввели");
} else {
    if (age < 12) {
        alert("Вы ребенок");
    } else if (age >= 12 && age <= 17) {
        alert("Вы подросток");
    } else {
        alert("Вы взрослый");
    }
}