async function calcEncryptionEarnings(encryptionsTotal, keysTotal){
	
    // 40 box, 50 key
    // 50 box 40 key
    usedUp=Math.min(encryptionsTotal,keysTotal*1.1);
    // 40box < 55key usedUp = 40box 0left 14keysLeft (more keys)
    // 50box > 44key usedUp = 44box 6left  0keysLeft (more boxes)
    boxesLeft=Math.floor(encryptionsTotal-usedUp);
    keysLeft=Math.max(0,Math.floor(encryptionsTotal*0.1+(keysTotal-encryptionsTotal)));
    $("#encryptionRemainingCountID").text(boxesLeft.toString());
    $("#encryptionKeyLeftCountID").text(keysLeft.toString());
    goldEarnedEst=parseInt(((usedUp)*4269)/10000); //42s69c per encr in trophies
    silverEarnedEst=parseInt(((usedUp)*4269)/100%100);
    copperEarnedEst=parseInt(((usedUp)*4269)%100);

    $("#goldEarnID").text(goldEarnedEst.toString())
    $("#silverEarnID").text(silverEarnedEst.toString())
    $("#copperEarnID").text(copperEarnedEst.toString())

    goldMaterialEarnedEst=parseInt(((usedUp)*228)/10000); //2s28c per encr in materials
    silverMaterialEarnedEst=parseInt(((usedUp)*228)/100%100);
    copperMaterialEarnedEst=parseInt(((usedUp)*228)%100);

    $("#goldMaterialEarnID").text(goldMaterialEarnedEst.toString())
    $("#silverMaterialEarnID").text(silverMaterialEarnedEst.toString())
    $("#copperMaterialEarnID").text(copperMaterialEarnedEst.toString())
    
    totalGoldAfter = parseInt(targetCurrency.value)+(usedUp)*4269;
    totalGold=parseInt(totalGoldAfter/10000); //42s69c per encr in trophies
    totalSilver=parseInt(totalGoldAfter/100%100);
    totalCopper=parseInt(totalGoldAfter%100);

    $("#goldEarnTotalID").text(totalGold.toString());
    $("#silverEarnTotalID").text(totalSilver.toString());
    $("#copperEarnTotalID").text(totalCopper.toString());
}

//calcEncryptionEarnings(parseInt($("#encryptionTpCountID").text())+parseInt($("#encryptionCountID").text()),parseInt($("#keyCountID").text()))

