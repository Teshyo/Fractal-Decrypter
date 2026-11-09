var targetCurrency;

async function getWalletData() {
    const url = `https://api.guildwars2.com/v2/account/wallet?access_token=${localStorage.getItem('gw2_api_key')}`;
    const response = await fetch(url);
    const data = await response.json(); // This turns the JSON into a JavaScript array

    targetCurrency = data.find(item => item.id === 1);

    if (targetCurrency) {
        gold = parseInt(targetCurrency.value / 10000);
        silver = parseInt((targetCurrency.value / 100) % 100);
        copper = parseInt(targetCurrency.value % 100);

        $("#goldCountID").text(gold);
        $("#silverCountID").text(silver);
        $("#copperCountID").text(copper);
    }
}

async function getTpItems(itemID, field) {
    $("#" + field).text("-");
    const url = `https://api.guildwars2.com/v2/commerce/delivery?access_token=${localStorage.getItem('gw2_api_key')}`;
    const res = await fetch(url);
    const data = await res.json();

    const itemCount = data.items.reduce((count, item) => {
        if (item && item.id === itemID) {
            return count += item.count;
        }
        return count;
    }, 0);

    $("#" + field).text(itemCount.toString());
}
// fractal encryption id is 75919 ,test with ar+1 49424
async function getInventoryData(itemID, character) {
    const url = `https://api.guildwars2.com/v2/characters/${character}/inventory?access_token=${localStorage.getItem('gw2_api_key')}`;
    const response = await fetch(url);
    const data = await response.json(); // This turns the JSON into a JavaScript array

    const itemCount = 0;

    const totalCount = data.bags.reduce((sum, bag) => {
        if (bag) {
            const inventoryCount = bag.inventory.reduce((invC, item) => {
                if (item && item.id === itemID) {
                    return invC += item.count;
                }
                return invC;
            }, 0);
            return sum += inventoryCount;
        }
    }, 0);
    return totalCount;
}

async function getCharacterInventories(){
    const url = `https://api.guildwars2.com/v2/characters?access_token=${localStorage.getItem('gw2_api_key')}`;
    console.log({url});
    const res = await fetch(url);
    const names = await res.json();

    const encryptionPromises = names.map((name) => {
	return getInventoryData(75919,name); // return is needed because braces remove implicit return
    });

    const keyPromises = names.map((name) =>{
	return getInventoryData(70438,name);
    });

    const encryptions = await Promise.all(encryptionPromises);
    const keys = await Promise.all(keyPromises)
    console.log({encryptions});
    
    var allEncryptions = encryptions.reduce((sum, num) => sum + (Number(num) || 0), 0);
    console.log({allEncryptions});
    var allKeys = keys.reduce((sum, num)=> (sum+ Number(num) || 0),0)

    $("#encryptionCountID").text(allEncryptions.toString());
    $("#encryptionKeyCountID").text(allKeys.toString());

    //****************************************************
    // this works but each character inventory processing is done sequential
    // foreach is synch and does not work with awaits
    // forof does support awaits
    /*
    var charactersProcessed = 0;
    var allInvEncryptions = 0;
    var allInvKeys = 0;
    const results = names.forEach((name) => {
	allInvEncryptions += await getInventoryData(75919, "encryptionCountID", name);//box
	allInvKeys += await getInventoryData(70438, "encryptionKeyCountID", name);
	charactersProcessed +=1;
	if(charactersProcessed==names.length){
	    $("#encryptionCountID").text(allInvEncryptions.toString());
	    $("#encryptionKeyCountID").text(allInvKeys.toString());
 	}
	})
    for (const name of names){
	allInvEncryptions += await getInventoryData(75919, "encryptionCountID", name);//box
	allInvKeys += await getInventoryData(70438, "encryptionKeyCountID", name);
	charactersProcessed +=1;
	if(charactersProcessed==names.length){
	    $("#encryptionCountID").text(allInvEncryptions.toString());
	    $("#encryptionKeyCountID").text(allInvKeys.toString());
	    console.log('done');
	}	
    }
    */
}

async function getTPItemPrice(itemID){
    const url = `https://api.guildwars2.com/v2/commerce/prices?ids=${itemID}`;
    const res = await fetch(url);
    const data = await res.json();

    var itemBuyCost = data[0].buys.unit_price;
    var itemSellCost = data[0].sells.unit_price
    return [itemID,itemBuyCost,itemSellCost];
}
