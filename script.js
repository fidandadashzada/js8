let massiv = document.getElementById('massiv')
let n = document.getElementById('n')
let son = document.getElementById('son')
let arr = []

function elave() {
    arr.push(n.value)
    n.value = ''
    massiv.innerHTML = arr
}
function baslangicelave() {
    arr.unshift(n.value)
    n.value = ''
    son.innerHTML = arr
}
function baslangicsil() {
    son.innerHTML = arr.shift()
    son.innerHTML = arr
}
function sonsil() {
    son.innerHTML = arr.pop()
    son.innerHTML = arr
}
function sonelave() {
    arr.push(n.value)
    n.value = ''
    son.innerHTML = arr
}
function deyis() {
    arr.splice(1, 1, n.value)
    n.value = ''
    son.innerHTML = arr
}
