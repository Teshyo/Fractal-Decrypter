const characterNameField = document.getElementById('characterNameDisplay')
characterNameField.textContent = characterName;

const goldOutputField = document.getElementById('goldCountID')
const silverOutputField = document.getElementById('silverCountID')
const copperOutputField = document.getElementById('copperCountID')

async function getWalletData() {
        goldOutputField.textContent = '-';
        silverOutputField.textContent = '-';
        copperOutputField.textContent = '-';
    const url = `https://api.guildwars2.com/v2/account/wallet?access_token=${accessToken}`;
    const response = await fetch(url);
    const data = await response.json(); // This turns the JSON into a JavaScript array

    const targetCurrency = data.find(item => item.id === 1);

    if (targetCurrency) {
        gold = parseInt(targetCurrency.value/10000);
        goldOutputField.textContent = gold;
        silver = parseInt((targetCurrency.value/100)%100);
        silverOutputField.textContent = silver;
        copper = parseInt(targetCurrency.value%100);
        copperOutputField.textContent = copper;
    }
}
getWalletData();

const encryptionOutputField = document.getElementById('encryptionCountID')

// fractal encryption id is 75919 ,test with ar+1 49424
async function getInventoryData(itemID, field) {
    field.textContent= '-';
    const url = `https://api.guildwars2.com/v2/characters/${characterName}/inventory?access_token=${accessToken}`;
    const response = await fetch(url);
    const data = await response.json(); // This turns the JSON into a JavaScript array
    
    const itemCount = 0;

    const totalCount = data.bags.reduce((sum, bag) =>{
        if(bag){
            const inventoryCount = bag.inventory.reduce((invC, item) =>{
                if(item && item.id === itemID){
                    return invC+=item.count;
                }
                return invC;
            },0);
            return sum+=inventoryCount;
        }
    },0);

    field.textContent= totalCount;
    

}
getInventoryData(75919,encryptionOutputField);

const encryptionKeyOutputField = document.getElementById('encryptionKeyCountID')
getInventoryData(70438,encryptionKeyOutputField); // 70438 encr key id

async function getTpItems(itemID, field){
    const url = `https://api.guildwars2.com/v2/commerce/delivery?access_token=${accessToken}`;
    const res = await fetch(url);
    const data = await res.json();

    const itemCount = data.items.reduce((count, item) => {
        if(item && item.id === itemID){
            return count+= item.count;
        }
        return count;
    },0);

    field.textContent = itemCount;
}

const encryptionTpOutputField = document.getElementById('encryptionTpCountID')
getTpItems(75919,encryptionTpOutputField);