/**
 * 1. Сортировка строки чисел по возрастанию
 */
export function arraySorting(data) {
    // Превращаем строку в массив, приводим к числам и сортируем
    return data
        .split(',')
        .map(Number)
        .sort((a, b) => a - b)
        .join(',');
}

/**
 * 2. Фильтрация массива (удаляем числа > 100)
 */
export function arrayFiltering(data) {
    // Оставляем только те элементы, которые меньше или равны 100
    return data.filter((num) => num <= 100);
}

/**
 * 3. Чередование двух массивов
 */
export function arrayPushing(array1, array2) {
    const result = [];

    // Проходим по индексам от 0 до 4 (так как размерность 5)
    for (let i = 0; i < array1.length; i++) {
        result.push(array1[i]);
        result.push(array2[i]);
    }

    return result;
}
