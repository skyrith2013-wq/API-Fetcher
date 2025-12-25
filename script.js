
const li = document.getElementsByTagName("li");
const button = document.getElementsByTagName("button")[0];
const h1 = document.getElementsByTagName("h1")[0];

button.addEventListener("click", async (e) => {
    e.preventDefault();
    li[6].textContent = ""
    const name = document.getElementsByTagName("input")[0].value.toLowerCase();

    try {

        try {
            let pokeAPI = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
            data = await pokeAPI.json();
        }
        catch (error) {
            h1.textContent = "Internet Connection Lost!";
        };

        const Pokename = data.name;
        const PokeID = data.id;
        const Pokeheight = data.height;
        const Pokeweight = data.weight;
        const Poketype = data.types.map(t => t.type.name);

        let abi_rand_1 = Math.floor(Math.random() * data.abilities.length);
        let abi_rand_2 = Math.floor(Math.random() * data.abilities.length);

        if (abi_rand_1 == abi_rand_2) {

            var ability1 = data.abilities[abi_rand_1].ability.name;
            var ability2 = "";

        } else if (abi_rand_1 != abi_rand_2) {

            var ability1 = data.abilities[abi_rand_1].ability.name;
            var ability2 = `, ${data.abilities[abi_rand_2].ability.name}`;
            
        };

        li[6].textContent += `Moves : `

        for (let i = 0; i < 4; i++) {
            var mov_rand = Math.floor(Math.random() * data.moves.length);
            li[6].textContent += `${data.moves[mov_rand].move.name}, `
            mov_rand = Math.floor(Math.random() * data.moves.length);
        };
        
        
        li[0].textContent = `Name : ${Pokename}`;
        li[1].textContent = `ID : ${PokeID}`;
        li[2].textContent = `Height : ${Pokeheight} units`;
        li[3].textContent = `Weight : ${Pokeweight} units`;
        li[4].textContent = `Type : ${Poketype}`;
        li[5].textContent = `Ablilities : ${ability1} ${ability2}`;
        li[6].textContent += `${data.moves[mov_rand].move.name}`
        

        console.log(data.moves[120].move.name);
        console.log(data.moves.length);
        // console.log(data.abilities.length);


    }
    catch (error) {
        console.log(error)
    };
});
