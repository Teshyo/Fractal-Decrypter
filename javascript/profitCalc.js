$(document).ready(function () {
    var TPItemPrices;
    var encrLBuy;
    var encrQBuy;
    var stabLBuy;
    var stabQBuy;
    var isQuickBuy;
    var addInventoryEncryptions;
    var addInventoryKeys;
    async function getTPData(){
        TPItemPrices = await Promise.all([getTPItemPrice(75919), getTPItemPrice(73248)]);
        encrLBuy = TPItemPrices[0][1]; // make a buy listing
        encrQBuy = TPItemPrices[0][2]; // quick buy

        stabLBuy = TPItemPrices[1][1]; // same with different item
        stabQBuy = TPItemPrices[1][2];
        $(".inputTable").trigger("change");
    }
    getTPData()

    
    $(".inputTable").on("change",  function () {
        isQuickBuy = $("#quickBuyCheckID").prop("checked");
        addInventoryEncryptions = $("#addBoxesCheckID").prop("checked");
        addInventoryKeys = $("#addInventoryKeysCheckID").prop("checked");
        if(!isQuickBuy){
            $("#encryptionTPPriceID").text(Math.trunc(encrLBuy/100).toString()+"s"+(encrLBuy%100).toString()+"c");
            $("#stabMatrixTPPriceID").text(Math.trunc(stabLBuy/100).toString()+"s"+(stabLBuy%100).toString()+"c");
        }
        else{
            $("#encryptionTPPriceID").text(Math.trunc(encrQBuy/100).toString()+"s"+(encrQBuy%100).toString()+"c");
            $("#stabMatrixTPPriceID").text(Math.trunc(stabQBuy/100).toString()+"s"+(stabQBuy%100).toString()+"c");
        }
        var keysDeeplyDiscountedCount = parseInt($("#deeplyDiscountedKeysID").val()) || 0;
        var keysDeeplyDiscounted = keysDeeplyDiscountedCount * 2000;

        var keysDiscountedCount = parseInt($("#discountedKeysID").val()) || 0;
        var keysDiscounted = keysDiscountedCount * 2504;

        var keysExpensiveCount = parseInt($("#expensiveKeysID").val()) || 0;
        var keysExpensive = keysExpensiveCount * 3000;

        var keysStabMatrixCount = parseInt($("#stabMatrixKeysID").val()) || 0;
        var keysStabMatrix = keysStabMatrixCount * (isQuickBuy ? stabQBuy : stabLBuy);

        var keysIntegMatrixCount = parseInt($("#integMatrixKeysID").val()*10) || 0;
        
        var encryptionTPCount = parseInt($("#TPEncryptionsID").val()) || 0;
        var encryptionTP = encryptionTPCount * (isQuickBuy ? encrQBuy : encrLBuy);

        var encryptionFromFractalsCount = parseInt($("#encryptionFromFractalsID").val()) || 0;

        var keyFromFractalsCount = parseInt($("#keyFromFractalsID").val()) || 0;

        

        var walletGoldNeeded = keysDeeplyDiscounted + keysDiscounted + encryptionTP + keysExpensive + keysStabMatrix;
         var additionalInvKeys = parseInt($("#encryptionKeyCountID").text()) || 0;
        var keyCount = keysDeeplyDiscountedCount + keysDiscountedCount + keyFromFractalsCount + keysExpensiveCount + keysStabMatrixCount +
         keysIntegMatrixCount + (addInventoryKeys?additionalInvKeys:0);
        var additionalInvEncryptions = parseInt($("#encryptionCountID").text()) || 0;
        var encryptionCount = encryptionTPCount + encryptionFromFractalsCount + (addInventoryEncryptions?additionalInvEncryptions:0);
        
        usedUp = Math.min((encryptionCount), (keyCount * 1.1));
        goldEarned = usedUp*4269;
        materialsEarned = usedUp*228;

        $("#goldNeededCalcID").text(Math.floor((walletGoldNeeded/10000)).toString());
        $("#silverNeededCalcID").text(Math.floor(walletGoldNeeded/100%100).toString());
        $("#copperNeededCalcID").text((walletGoldNeeded%100%100).toString());

        $("#goldMaterialGoldMadeCalcID").text(Math.trunc((materialsEarned/10000)).toString());
        $("#silverMaterialGoldMadeCalcID").text(Math.trunc(materialsEarned/100%100).toString());
        $("#copperMaterialGoldMadeCalcID").text(Math.trunc(materialsEarned%100%100).toString());

        $("#goldMadeCalcID").text(Math.trunc((goldEarned/10000)).toString());
        $("#silverMadeCalcID").text(Math.trunc(goldEarned/100%100).toString());
        $("#copperMadeCalcID").text(Math.trunc(goldEarned%100%100).toString());

        var walletGoldProfit = goldEarned-walletGoldNeeded;
        $("#goldProfitCalcID").text(Math.trunc((walletGoldProfit/10000)).toString());
        $("#silverProfitCalcID").text(Math.trunc(walletGoldProfit/100%100).toString());
        $("#copperProfitCalcID").text(Math.trunc(walletGoldProfit%100%100).toString());

    });

});

