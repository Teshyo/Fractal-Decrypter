function createWalletGoldCalcComponent(containerID,spanID){
    $("#"+containerID).html(`
          <div class=currency-container>
            <span id="gold${spanID}ID"></span>
            <div class="mini-img-container">
              <img src="https://wiki.guildwars2.com/images/d/d1/Gold_coin.png" alt="Gold img">
            </div>
            <span id="silver${spanID}ID"></span>
            <div class="mini-img-container">
              <img src="https://wiki.guildwars2.com/images/3/3c/Silver_coin.png" alt="Silver img">
            </div>
            <span id="copper${spanID}ID"></span>
            <div class="mini-img-container">
              <img src="https://wiki.guildwars2.com/images/e/eb/Copper_coin.png" alt="Copper img">
            </div>
          </div>`
    );
}

function createWalletGoldComponent(containerID,spanID,string){
  $("#" + containerID).html(`
      <div class=output-container>
        <p style="margin-left:12px;color:#FF953F;margin-right:auto">${string}</p>
          <div class=currency-container>
            <span id="gold${spanID}ID"></span>
            <div class="mini-img-container">
              <img src="https://wiki.guildwars2.com/images/d/d1/Gold_coin.png" alt="Gold img">
            </div>
            <span id="silver${spanID}ID"></span>
            <div class="mini-img-container">
              <img src="https://wiki.guildwars2.com/images/3/3c/Silver_coin.png" alt="Silver img">
            </div>
            <span id="copper${spanID}ID"></span>
            <div class="mini-img-container">
              <img src="https://wiki.guildwars2.com/images/e/eb/Copper_coin.png" alt="Copper img">
            </div>
          </div>
        </div>`
  );
}

function createItemImageComponent(containerID,string,spanID,image,imageAlt){
  $("#"+containerID).html(`        
    <div class=output-container>
          <p style="margin-left:12px;color:#FF953F">${string}</p>
          <div class=currency-container>
            <p><span id=${spanID}>></span></p>
            <div class="img-container">
              <img src=${image} alt=${imageAlt}>
            </div>
          </div>
        </div>
`)
}

function createProfitCalcTable(containerID) {
  $("#" + containerID).html(`

  <div style="padding-top:20px;" class="inputTable">
    <p><input id="quickBuyCheckID" name="quickBuyCheck" type="checkbox">TP quick buy?</input></p>
    <p><input id="addBoxesCheckID" name="addBoxesCheck" type="checkbox">Add boxes to calculations?</p>
    <p><input id="addInventoryKeysCheckID" name="addInventoryKeysCheck" type="checkbox">Add keys in inventory to calculations?</p>
  </div>
  <div class="container-container">
    <div class="container">
        <p style="font-weight: bold;">Profit calculator</p>
        <table class="inputTable">
          <tr>
            <td>Buying deeply discounted keys for 20s (0-30 a day):</td>
            <td> <input type="number" id="deeplyDiscountedKeysID" value="0" min="0"></td>
          </tr>
          <tr>
            <td>Buying discounted keys for 25s4c (0-30 a day):</td>
            <td><input type="number" id="discountedKeysID" value="0" min="0"></td>
          </tr>
          <tr>
            <td>Buying keys for 30s:</td>
            <td><input type="number" id="expensiveKeysID" value="0" min="0"></td>
          </tr>  
          <tr>
            <td>Buying keys with stabilizing matrices (<span id="stabMatrixTPPriceID"></span>):</td>
            <td><input type="number" id="stabMatrixKeysID" value="0" min="0"></td>
          </tr>
          <tr>
            <td>Buying keys with integrated fractal matrices (each is 10 keys):</td>
            <td><input type="number" id="integMatrixKeysID" value="0" min="0"></td>
          </tr>
          <tr>
            <td>Buying encryptions from TP(<span id="encryptionTPPriceID"></span>):</td>
            <td><input type="number" id="TPEncryptionsID" value="0" min="0"></td>
          </tr>   
          <tr>
            <td>Earn encryptions from fractals:</td>
            <td><input type="number" id="encryptionFromFractalsID" value="0" min="0"></td>
          </tr>
         <tr>
            <td>Earn keys from fractals:</td>
            <td><input type="number" id="keyFromFractalsID" value="0" min="0"></td>
          </tr>                      
        </table>

        <p style="font-weight: bold;">Costs and profits</p>
        <table>
          <tr>
            <td>Gold needed:</td>
            <td><div id="neededCalcID"></div></td>
          </tr>
          <tr>
            <td>Estimated material gold earnings:</td>
            <td><div id="materialGoldMadeCalcID"></div></td>
          </tr>    
          <tr>
            <td>Estimated liquid gold earnings:</td>
            <td><div id="madeCalcID"></div></td>
          </tr> 
          <tr>
            <td>Estimated liquid gold profit:</td>
            <td><div id="profitCalcID"></div></td>
          </tr>                 
        </table>
    </div>
  </div>`)
}