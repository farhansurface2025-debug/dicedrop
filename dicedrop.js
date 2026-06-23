export default {
  async fetch(request) {
    const url = new URL(request.url);
    const bet = url.searchParams.get('bet') || '50';
    const uid = url.searchParams.get('uid') || '0';
    const gid = url.searchParams.get('gid') || '0';
    const bot = url.searchParams.get('bot') || 'dropx_bot';

    const html = `<!DOCTYPE html>
<html lang="fa">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, user-scalable=no">
<title>🎲 Dice Rush</title>
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    background: radial-gradient(circle at top, #1a1a2e, #0f3460);
    min-height: 100vh; display: flex; flex-direction: column;
    align-items: center; justify-content: center; color: white; overflow: hidden;
  }
  .container { text-align: center; padding: 20px; }
  .header { font-size: 2.8em; font-weight: bold; margin-bottom: 5px; text-shadow: 0 0 20px #e94560; }
  .bet-info {
    background: rgba(255,255,255,0.15); padding: 12px 25px;
    border-radius: 20px; font-size: 1.4em; margin: 15px 0;
    backdrop-filter: blur(10px); border: 1px solid rgba(255,255,255,0.2);
  }
  .dice-area { display: flex; justify-content: center; gap: 30px; margin: 30px 0; }
  .dice {
    width: 130px; height: 130px;
    background: white; border-radius: 20px;
    display: flex; align-items: center; justify-content: center;
    font-size: 4.5em; font-weight: bold; color: #1a1a2e;
    box-shadow: 0 0 30px rgba(233,69,96,0.6);
    transition: transform 0.1s;
  }
  .rolling { animation: shake 0.12s infinite; }
  @keyframes shake {
    0% { transform: rotate(0deg) scale(1); }
    25% { transform: rotate(15deg) scale(1.05); }
    50% { transform: rotate(-15deg) scale(1.1); }
    75% { transform: rotate(10deg) scale(1.05); }
    100% { transform: rotate(0deg) scale(1); }
  }
  .result-box {
    background: rgba(255,255,255,0.2); padding: 15px; border-radius: 15px;
    margin: 15px 0; font-size: 1.3em; display: none;
  }
  .btn {
    background: linear-gradient(135deg, #e94560, #c23152);
    border: none; padding: 15px 45px; font-size: 1.4em; font-weight: bold;
    color: white; border-radius: 50px; cursor: pointer;
    box-shadow: 0 8px 25px rgba(233,69,96,0.6); transition: 0.3s;
    margin: 10px;
  }
  .btn:active { transform: scale(0.95); }
  .btn.secondary { background: linear-gradient(135deg, #0f3460, #16213e); box-shadow: 0 8px 25px rgba(15,52,96,0.6); }
  .btn:disabled { opacity: 0.5; pointer-events: none; }
</style>
</head>
<body>
<div class="container">
  <div class="header">🎲 DICE RUSH</div>
  <div class="bet-info" id="betInfo">💰 شرط: ${bet} امتیاز</div>
  <div class="dice-area">
    <div class="dice" id="dice1">⚀</div>
    <div class="dice" id="dice2">⚀</div>
  </div>
  <div class="result-box" id="resultBox"></div>
  <button class="btn" id="rollBtn" onclick="rollDice()">🎲 پرتاب تاس</button>
  <button class="btn secondary" id="againBtn" style="display:none;" onclick="playAgain()">🔄 بازی دوباره</button>
</div>

<script>
  const bet = parseInt('${bet}');
  const botUsername = '${bot}';
  let rolled = false;

  function rollDice() {
    if (rolled) return;
    rolled = true;
    const d1 = document.getElementById('dice1');
    const d2 = document.getElementById('dice2');
    const resBox = document.getElementById('resultBox');
    const rollBtn = document.getElementById('rollBtn');
    const againBtn = document.getElementById('againBtn');
    d1.classList.add('rolling'); d2.classList.add('rolling');
    rollBtn.disabled = true;

    const o1 = Math.floor(Math.random() * 6) + 1;
    const o2 = Math.floor(Math.random() * 6) + 1;

    setTimeout(() => {
      d1.classList.remove('rolling'); d2.classList.remove('rolling');
      d1.textContent = ['⚀','⚁','⚂','⚃','⚄','⚅'][o1-1];
      d2.textContent = ['⚀','⚁','⚂','⚃','⚄','⚅'][o2-1];
      const sum = o1 + o2;
      let win = 0, msg = '';
      if (sum >= 8) { win = bet * 2; msg = '🎉 برنده شدی! مجموع: ' + sum + '<br>💰 جایزه: ' + win + ' امتیاز'; }
      else if (sum === 7) { win = Math.floor(bet / 2); msg = '😐 مساوی! مجموع: 7<br>🔄 برگشت: ' + win + ' امتیاز'; }
      else { msg = '😞 باختی! مجموع: ' + sum + '<br>💔 این دفعه شانس نیاوردی'; }

      resBox.style.display = 'block';
      resBox.innerHTML = msg;
      againBtn.style.display = 'inline-block';

      // ارسال نتیجه به ربات
      try {
        if (window.TelegramGameProxy) {
          TelegramGameProxy.shareScore(win);
        }
      } catch(e) {}
    }, 1500);
  }

  function playAgain() {
    const link = 'https://t.me/' + botUsername + '?start=dice_' + bet;
    try {
      if (window.TelegramGameProxy) {
        TelegramGameProxy.openLink(link);
      } else {
        window.open(link, '_blank');
      }
    } catch(e) {
      window.open(link, '_blank');
    }
  }
</script>
</body>
</html>`;

    return new Response(html, {
      headers: { 'Content-Type': 'text/html;charset=UTF-8' }
    });
  }
};