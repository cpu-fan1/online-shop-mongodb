module.exports = function () {
    return `ZAKAZ-${Date.now()}-${Math.ceil(Math.random() * 10 ** 10)}`
}  