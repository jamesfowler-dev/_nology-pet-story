// Variables
const petName = "Lightening"; 
let energy = 60;
let hunger = 70; 
let happiness = 50; 


// Functions
const feed = () => {
    if (hunger < 10) {
        console.log("the pet refuses to eat!");
    } else {
        hunger -= 25;
        energy += 10;
    }
    return `${hunger} ${energy}` 
}

const play = () => {
    if (energy < 20) {
        console.log("the pet is too tired to play!");
    } else {
        energy -= 5;
        happiness += 10;
        hunger += 10;
    }
    return `${energy} ${happiness} ${hunger}` 
}

const sleep = () => {
        energy += 35;
        hunger += 10;
        return `${hunger} ${energy}` 
    }

const checkStatus = () => {
    console.log(`Energy: ${energy}`);
    console.log(`Hunger: ${hunger}`);
    console.log(`Happiness: ${happiness}`);
}


// Storyboard
console.log(`Once upon a time, ${petName} decided to go on an adventure. 
Before heading off, he wanted to check he had everything in place for the journey.`)
console.log("")
checkStatus()
console.log("")
console.log(`Afterwards, he decided to start his trip. 5 mins in and ${petName}'s belly was 
rumbling so he decided to ask his human family for a pouch of tuna.`);
console.log("")
feed()
console.log("")
checkStatus()
console.log("")
console.log("That's better! With a full belly, he then decided to continue on to the cat\nplayground where he found another cat to play with.")
console.log("")
play();
console.log("")
checkStatus()
console.log("")
console.log("Not wanting to do too much too soon, he decided to head home for an afternoon nap.")
console.log("")
sleep();
console.log("")
checkStatus()
console.log("")
console.log("The end.")


