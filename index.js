var targetCurrency;

async function getWalletData() {
    $("#goldCountID").text("-");
    $("#silverCountID").text("-");
    $("#copperCountID").text("-");
    
    $("#goldEarnID").text("-");
    $("#silverEarnID").text("-");
    $("#copperEarnID").text("-");

    $("#goldEarnTotalID").text("-");
    $("#silverEarnTotalID").text("-");
    $("#copperEarnTotalID").text("-");

    $("#goldMaterialEarnID").text("-");
    $("#silverMaterialEarnID").text("-");
    $("#copperMaterialEarnID").text("-");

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

// fractal encryption id is 75919 ,test with ar+1 49424
async function getInventoryData(itemID, field) {
    $("#" + field).text("-");
    const url = `https://api.guildwars2.com/v2/characters/${localStorage.getItem('gw2_character_name')}/inventory?access_token=${localStorage.getItem('gw2_api_key')}`;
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

    $("#" + field).text(totalCount.toString());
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

$(document).ready(function () {
    //value prep
    $("#goldCountID").text("-");
    $("#silverCountID").text("-");
    $("#copperCountID").text("-");
    $("#encryptionCountID").text("-");
    $("#encryptionTpCountID").text("-");
    $("#encryptionKeyCountID").text("-");
    $("#encryptionRemainingCountID").text("-");
    $("#encryptionKeyLeftCountID").text("-");
    
    // set values
    //getWalletData(); // gets gold only now
    if (localStorage.getItem('gw2_character_name')) {
	const runAfterAll = async () => {
	    try{
		
		const res = await Promise.all([getInventoryData(75919, "encryptionCountID"),getInventoryData(70438, "encryptionKeyCountID"),getWalletData()])
		calcEncryptionEarnings(parseInt($("#encryptionTpCountID").text())+parseInt($("#encryptionCountID").text()),parseInt($("#encryptionKeyCountID").text()));
		//calcEncryptionEarnings(50,40); // test scenarion for when user has x boxes and y keys
	    }
	    catch(error){
		console.log('Error: ',error)
	    }
	}
	runAfterAll();
	//getInventoryData(75919, "encryptionCountID"); // get fractal encryptions in selected char inv
        //getInventoryData(70438, "encryptionKeyCountID"); // 70438 encr key id

    }
    getTpItems(75919, "encryptionTpCountID"); // get fractal encryptions in TP
//    calcEncryptionEarnings(parseInt($("#encryptionTpCountID").text())+parseInt($("#encryptionCountID").text()),parseInt($("#keyCountID").text()))
});
