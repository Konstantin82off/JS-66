// Тестовый файл с ошибками ESLint
var x = 1;
var y = 2;
console.log(x, y)

function test() {
    return
    console.log('unreachable');
}

const unused = 42;
