// JavaScript
console.log('Hello world!');

const drawButton = document.querySelector('#drawButton');
const resultDisplay = document.querySelector('#resultDisplay');

// ボタンがクリックされたら、動作させる
drawButton.addEventListener('click', () => {
  //動作を記述
   // 0から1未満のランダムな数字を生成する
    const randomNumber = Math.random();
    console.log(randomNumber); // コンソールに表示（確認用）

    // 既存のクラスを削除
    resultDisplay.className = '';
    document.body.className = '';
    document.body.classList.remove('red', 'yellow', 'green', 'blue', 'gray');

       // 0.3 未満だったら
    if (randomNumber < 0.1) {
        resultDisplay.textContent = '大吉';
        document.body.classList.add('red');

    } else if (randomNumber < 0.3) {
        resultDisplay.textContent = '吉';
        document.body.classList.add('yellow');


     } else if (randomNumber < 0.5) {
        resultDisplay.textContent = '中吉';
        document.body.classList.add('green');


     } else if (randomNumber < 0.7) {
        resultDisplay.innerHTML = '永吉<br><img src="sozai/35-1.jpg" alt="永吉画像" style="max-width:200px;">';
        document.body.classList.add('blue');


    // どちらでもない場合
    } else {
        resultDisplay.textContent = new Date().toLocaleDateString("ja-JP", {year: "numeric",month: "2-digit",
   day: "2-digit"}).replace('/', '-')
   document.body.classList.add('gray');

    }

  
});