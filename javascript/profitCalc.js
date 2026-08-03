$(document).ready(function () {
    var TPItemPrices;
    var encrLBuy;
    var encrQBuy;
    var stabLBuy;
    var stabQBuy;
    async function getTPData(){
        TPItemPrices = await Promise.all([getTPItemPrice(75919), getTPItemPrice(73248)]);
        encrLBuy = TPItemPrices[0][1]; // make a buy listing
        encrQBuy = TPItemPrices[0][2]; // quick buy

        stabLBuy = TPItemPrices[1][1]; // same with different item
        stabQBuy = TPItemPrices[1][2];
        $("#encryptionTPPriceID").text(Math.trunc(encrLBuy/100).toString()+"s"+(encrLBuy%100).toString()+"c");
        $("#stabMatrixTPPriceID").text(Math.trunc(stabLBuy/100).toString()+"s"+(stabLBuy%100).toString()+"c");
    }
    getTPData()
    
    $(".inputTable").on("change", function () {
        var keysDeeplyDiscountedCount = parseInt($("#deeplyDiscountedKeysID").val()) || 0;
        var keysDeeplyDiscounted = keysDeeplyDiscountedCount * 2000;

        var encryptionTPCount = parseInt($("#TPEncryptionsID").val()) || 0;
        var encryptionTP = encryptionTPCount * encrLBuy;

        var encryptionFromFractalsCount = parseInt($("#encryptionFromFractalsID").val()) || 0;

        var walletGoldNeeded = keysDeeplyDiscounted + encryptionTP;

        usedUp = Math.min((encryptionTPCount+encryptionFromFractalsCount), ((keysDeeplyDiscountedCount) * 1.1));
        console.log(typeof encryptionTPCount)
        goldEarned = usedUp*4269-walletGoldNeeded;
        materialsEarned = usedUp*228;

        $("#goldNeededCalcID").text(Math.floor((walletGoldNeeded/10000)).toString());
        $("#silverNeededCalcID").text(Math.floor(walletGoldNeeded/100%100).toString());
        $("#copperNeededCalcID").text((walletGoldNeeded%100%100).toString());

        $("#goldMadeCalcID").text(Math.trunc((goldEarned/10000)).toString());
        $("#silverMadeCalcID").text(Math.trunc(goldEarned/100%100).toString());
        $("#copperMadeCalcID").text(Math.trunc(goldEarned%100%100).toString());

       
    });

});

