console.log('Happy developing ✨')

/*
 * Cross - 0
 * Broken Pillar - 1
 * Diamond - 2
 * Indented diamond - 3
 * Downward arrow - 4
 * Downward arrow with diamond - 5
 * 3 triangles - 6
 * Plus - 7
 * Angel - 8
 * A - 9
 * Pyramid with wings - 10
 * Rabbit - 11
 */

const combinations = [[1,2,3,4,0,5],[6,5,8,9,7,1],[9,10,7,8,6,1],[9,4,3,0,5,2],[1,11,3,2,0,5],[4,11,0,2,5,8]];

let logos = new Set([]);

function toggleLogo(logoID) {

    if (logos.has(logoID)) {

        logos.delete(logoID)
        document.getElementById(`floppy-disk-icon-${logoID}`).setAttribute('class', 'inactive')
        findValidOrders()

    } else if (logos.size < 4) {

        logos.add(logoID)
        document.getElementById(`floppy-disk-icon-${logoID}`).setAttribute('class', 'active')
        findValidOrders()

    }
}

function displayOrder(index) {
    const solutions = document.getElementById("solutions");
    solutions.style.display = 'block';
    solutions.innerHTML += `
    <div class="valid-order">
        <img class="${logos.has(combinations[index][0]) ? 'active' : 'inactive'}" src="assets/picture_${combinations[index][0]}.webp">
        <img class="${logos.has(combinations[index][1]) ? 'active' : 'inactive'}" src="assets/picture_${combinations[index][1]}.webp">
        <img class="${logos.has(combinations[index][2]) ? 'active' : 'inactive'}" src="assets/picture_${combinations[index][2]}.webp">
        <img class="${logos.has(combinations[index][3]) ? 'active' : 'inactive'}" src="assets/picture_${combinations[index][3]}.webp">
        <img class="${logos.has(combinations[index][4]) ? 'active' : 'inactive'}" src="assets/picture_${combinations[index][4]}.webp">
        <img class="${logos.has(combinations[index][5]) ? 'active' : 'inactive'}" src="assets/picture_${combinations[index][5]}.webp">
    </div>`;
}

function findValidOrders() {
    console.log("findValidOrders")
    let logosAsArray = Array.from(logos)
    console.log(`logosAsArray: ${logosAsArray}`)
    let validOrders = new Set([0,1,2,3,4,5])
    for (let i = 0; i < logosAsArray.length; i++) {
        console.log(`i: ${i}`)
        for (let j = 0; j < combinations.length; j++) {
            console.log(`j: ${j}`)
            console.log(`${combinations[j]} ${logosAsArray[i]}`)
            if (combinations[j].indexOf(logosAsArray[i]) === -1) {
                console.log(`removed ${logosAsArray[i]}`)
                validOrders.delete(j)
            }
        }
    }
    const solutions = document.getElementById("solutions");
    solutions.innerHTML = ``

    if (validOrders.size === 0) {
        document.getElementById('solutions-found').innerHTML = `There are no valid orders available.`
    } else if (validOrders.size === 1) {
        document.getElementById('solutions-found').innerHTML = `There is 1 valid order available.`
        // TODO display valid order below
        const validOrdersAsArray = Array.from(validOrders)
        validOrdersAsArray.forEach(order => displayOrder(order))
    } else {
        document.getElementById('solutions-found').innerHTML = `There are ${validOrders.size} valid orders available. ${Array.from(validOrders).toString()}`
        // TODO display valid orders below
        const validOrdersAsArray = Array.from(validOrders)
        validOrdersAsArray.forEach(order => displayOrder(order))

    }
}