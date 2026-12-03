console.log("Задание - 1");

// Создание массива из 5 чисел

let numbers = [12, 5, 8, 3, 10];

console.log("Исходный массив:", numbers);

// Добавление числа в конец массива

numbers.push(15);
console.log("После добавления:", numbers);

// Удаление числа из начала массива

numbers.shift();
console.log("После удаления первого числа:", numbers);

// Фильтрация чётных чисел

let evenNumbers = numbers.filter(function (number) {
    return number % 2 === 0;
});

console.log("Чётные числа:", evenNumbers);

// Умножение каждого числа на 5

let multipliedNumbers = numbers.map(function (number) {
    return number * 5;
});

console.log("Числа, умноженные на 5:", multipliedNumbers);

// Среднее арифметическое

let average = numbers.reduce(function (sum, number) {
    return sum + number;
}, 0) / numbers.length;

console.log("Среднее арифметическое:", average);

// Сортировка по возрастанию

let sortedNumbers = [...numbers].sort(function (a, b) {
    return a - b;
});

console.log("Сортировка по возрастанию:", sortedNumbers);


console.log("Задание - 2");

// Создание массива знаменитостей

let celebrities = [
    { name: "Michael Jackson", age: 50, role: "singer" },
    { name: "Leonardo DiCaprio", age: 51, role: "actor" },
    { name: "Taylor Swift", age: 36, role: "singer" },
    { name: "Cristiano Ronaldo", age: 41, role: "footballer" },
    { name: "Emma Watson", age: 36, role: "actress" },
    { name: "Elon Musk", age: 55, role: "businessman" },
    { name: "Billie Eilish", age: 24, role: "singer" },
    { name: "Tom Holland", age: 30, role: "actor" },
    { name: "Jenna Ortega", age: 24, role: "actress" },
    { name: "Justin Bieber", age: 32, role: "singer" }
];

console.log("Исходный массив знаменитостей:", celebrities);

// Массив только из имён

let names = celebrities.map(function (celebrity) {
    return celebrity.name;
});

console.log("Имена знаменитостей:", names);

// Массив строк с именем и ролью

let descriptions = celebrities.map(function (celebrity) {
    return celebrity.name + " is a " + celebrity.role;
});

console.log("Имена и роли:", descriptions);

// Поиск самого старшего знаменитости

let oldest = celebrities.reduce(function (oldest, celebrity) {
    return celebrity.age > oldest.age ? celebrity : oldest;
});

console.log("Самый старший:", oldest);

// Поиск самого младшего знаменитости

let youngest = celebrities.reduce(function (youngest, celebrity) {
    return celebrity.age < youngest.age ? celebrity : youngest;
});

console.log("Самый младший:", youngest);

// Разница в возрасте

let ageDifference = oldest.age - youngest.age;

console.log("Разница в возрасте:", ageDifference);

// Проверка несовершеннолетних

let hasMinor = celebrities.some(function (celebrity) {
    return celebrity.age < 18;
});

console.log("Есть ли несовершеннолетние:", hasMinor);

// Знаменитости старше 20 лет

let olderThan20 = celebrities.filter(function (celebrity) {
    return celebrity.age > 20;
});

console.log("Знаменитости старше 20 лет:", olderThan20);

// вроде бы ничего не забыла