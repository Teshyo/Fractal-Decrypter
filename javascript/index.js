$(document).ready(function () {
    //create divs
    createProfitCalcTable("profitCalculatorTable");

    createWalletGoldComponent("goldInWallet","Count", "Gold in wallet");
    createWalletGoldComponent("liquidGoldEarn", "Earn", "Liquid gold earning est.");
    createWalletGoldComponent("liquidGoldEarnTotal", "EarnTotal", "Total gold est.");
    createWalletGoldComponent("materialGoldEarn", "MaterialEarn", "Material gold earning est.");

    createWalletGoldCalcComponent("madeCalcID", "MadeCalc");
    createWalletGoldCalcComponent("profitCalcID", "ProfitCalc");
    createWalletGoldCalcComponent("materialGoldMadeCalcID", "MaterialGoldMadeCalc");
    createWalletGoldCalcComponent("neededCalcID", "NeededCalc");

    const encryptionImg = "https://wiki.guildwars2.com/images/0/03/Fractal_Encryption.png";

    const keyImg = "https://wiki.guildwars2.com/images/f/f0/Fractal_Encryption_Key.png";

    createItemImageComponent("inventoryEncryptions", "Fractal encryptions in inventory", "encryptionCountID", encryptionImg, "Fractal Encryption");
    createItemImageComponent("tpEncryptions", "Fractal encryptions in TP", "encryptionTpCountID", encryptionImg, "Fractal Encryption");
    createItemImageComponent("inventoryKeys", "Fractal encryption keys in inventory", "encryptionKeyCountID", keyImg, "Fractal Encryption Key");
    createItemImageComponent("remainingEncryptions", "Fractal encryptions remaining", "encryptionRemainingCountID", encryptionImg, "Fractal Encryption");
    createItemImageComponent("remainingKeys", "Fractal encryption keys left", "encryptionKeyLeftCountID", keyImg, "Fractal Encryption Key");
  

    //value prep
    prepareValues();
    
    // set values
	const runAfterAll = async () => {
	    try{
		    const res = await Promise.all([getCharacterInventories(),getWalletData()])
		    calcEncryptionEarnings(parseInt($("#encryptionTpCountID").text())+parseInt($("#encryptionCountID").text()),parseInt($("#encryptionKeyCountID").text()));
		    //calcEncryptionEarnings(50,40); // test scenarion for when user has x boxes and y keys
	    }
	    catch(error){
		    console.log('Error: ',error)
		    runAfterAll();
	    }
	}
	runAfterAll();
    getTpItems(75919, "encryptionTpCountID"); // get fractal encryptions in TP
});
