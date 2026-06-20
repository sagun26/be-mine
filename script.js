function createHeartsBG() {
    var heartsContainer = document.getElementById('heartsBg');
    for (var i = 0; i < 30; i++) {
        var heart = document.createElement('div');
        heart.className = 'heart-bg';
        heart.innerHTML = '💕';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDelay = Math.random() * 8 + 's';
        heart.style.fontSize = (15 + Math.random() * 20) + 'px';
        heartsContainer.appendChild(heart);
    }
}
createHeartsBG();

var yesResponses = [];
var noResponses = [];
var timerResponses = [];
var timerStarted = false;
var timerId = null;
var currentSelection = {};

function moveButtonAnywhere(id) {
    var btn = document.getElementById(id);
    var maxX = window.innerWidth - btn.offsetWidth - 20;
    var maxY = window.innerHeight - btn.offsetHeight - 20;
    var newX = Math.random() * maxX;
    var newY = Math.random() * maxY;
    btn.style.position = 'fixed';
    btn.style.left = newX + 'px';
    btn.style.top = newY + 'px';
    createEmoji();
    createEmoji();
    playSound();
    if (id === 'yes1') {
        showPopup('😤 Nope! Try again!');
    }
    if (!timerStarted && id === 'yes1') {
        timerStarted = true;
        startTimer();
    }
}

function playSound() {
    var audio = new Audio('https://www.soundjay.com/misc/sounds/bell-ringing-05.mp3');
    audio.volume = 0.3;
    audio.play().catch(function() {});
}

function showPopup(text) {
    var popup = document.createElement('div');
    popup.className = 'popup';
    popup.innerHTML = text;
    popup.style.left = (Math.random() * window.innerWidth / 2 + window.innerWidth / 4) + 'px';
    popup.style.top = (Math.random() * window.innerHeight / 2 + window.innerHeight / 4) + 'px';
    document.body.appendChild(popup);
    setTimeout(function() { popup.remove(); }, 2000);
}

function createEmoji() {
    var emoji = document.createElement('div');
    emoji.className = 'emoji';
    emoji.innerHTML = '💕';
    emoji.style.left = (Math.random() * window.innerWidth) + 'px';
    emoji.style.top = (Math.random() * window.innerHeight) + 'px';
    emoji.style.fontSize = (20 + Math.random() * 30) + 'px';
    document.body.appendChild(emoji);
    setTimeout(function() { emoji.remove(); }, 3000);
}

function selectRadio(groupName, value, question, answer) {
    currentSelection[groupName] = {value: value, question: question, answer: answer};
    var options = document.querySelectorAll('input[name="' + groupName + '"]');
    options.forEach(function(option) {
        option.parentElement.classList.remove('selected');
    });
    document.getElementById(groupName + '_' + value).parentElement.classList.add('selected');
    createEmoji();
}

function startTimer() {
    var countdown = 10;
    var timerMsg = document.getElementById('timerMsg');
    var countdownEl = document.getElementById('countdown');
    
    timerId = setInterval(function() {
        countdownEl.style.display = 'block';
        countdownEl.innerHTML = countdown + 's...';
        
        if (countdown <= 5) {
            timerMsg.style.display = 'block';
            timerMsg.innerHTML = '<span class="tease-text">😤 Still no Yes? Questions coming!</span>';
        }
        
        countdown--;
        
        if (countdown < 0) {
            clearInterval(timerId);
            showTimerQuestion(1);
        }
    }, 1000);
}

function showTimerQuestion(q) {
    currentSelection = {};
    hideAll();
    if (q === 1) document.getElementById('timerQ1').classList.remove('hidden');
    if (q === 2) document.getElementById('timerQ2').classList.remove('hidden');
    if (q === 3) document.getElementById('timerQ3').classList.remove('hidden');
    if (q === 4) document.getElementById('timerQ4').classList.remove('hidden');
    if (q === 5) document.getElementById('timerQ5').classList.remove('hidden');
}

function nextTimerQuestion(q) {
    var radioName = 'timerQ' + (q-1) + 'Radio';
    if (!currentSelection[radioName]) {
        showPopup('😤 Select an answer first!');
        return;
    }
    timerResponses.push(currentSelection[radioName]);
    currentSelection = {};
    hideAll();
    if (q === 2) document.getElementById('timerQ2').classList.remove('hidden');
    if (q === 3) document.getElementById('timerQ3').classList.remove('hidden');
    if (q === 4) document.getElementById('timerQ4').classList.remove('hidden');
    if (q === 5) document.getElementById('timerQ5').classList.remove('hidden');
}

function showTimerResponses() {
    var radioName = 'timerQ5Radio';
    if (!currentSelection[radioName]) {
        showPopup('😤 Select an answer first!');
        return;
    }
    timerResponses.push(currentSelection[radioName]);
    var list = document.getElementById('timerResponsesList');
    list.innerHTML = '';
    timerResponses.forEach(function(item, index) {
        var div = document.createElement('div');
        div.style.background = 'white';
        div.style.padding = '10px';
        div.style.margin = '8px 0';
        div.style.borderRadius = '10px';
        div.style.borderLeft = '4px solid #ff9900';
        div.innerHTML = '<strong style="color: #ff9900;">' + (index + 1) + '. ' + item.question + '</strong><br>' + item.answer;
        list.appendChild(div);
    });
    hideAll();
    document.getElementById('timerResponses').classList.remove('hidden');
}

function nextYesQuestion(q) {
    var radioName = 'yes' + (q-1) + 'Radio';
    if (!currentSelection[radioName]) {
        showPopup('😤 Select an answer first!');
        return;
    }
    yesResponses.push(currentSelection[radioName]);
    currentSelection = {};
    hideAll();
    if (q === 2) document.getElementById('yesQ2').classList.remove('hidden');
    if (q === 3) document.getElementById('yesQ3').classList.remove('hidden');
    if (q === 4) document.getElementById('yesQ4').classList.remove('hidden');
    if (q === 5) document.getElementById('yesQ5').classList.remove('hidden');
}

function nextNoQuestion(q) {
    var radioName = 'no' + (q-1) + 'Radio';
    if (!currentSelection[radioName]) {
        showPopup('😤 Select an answer first!');
        return;
    }
    noResponses.push(currentSelection[radioName]);
    currentSelection = {};
    hideAll();
    if (q === 2) document.getElementById('noQ2').classList.remove('hidden');
    if (q === 3) document.getElementById('noQ3').classList.remove('hidden');
    if (q === 4) document.getElementById('noQ4').classList.remove('hidden');
    if (q === 5) document.getElementById('noQ5').classList.remove('hidden');
}

function showYesResponses() {
    var radioName = 'yes5Radio';
    if (!currentSelection[radioName]) {
        showPopup('😤 Select an answer first!');
        return;
    }
    yesResponses.push(currentSelection[radioName]);
    var list = document.getElementById('yesResponsesList');
    list.innerHTML = '';
    yesResponses.forEach(function(item, index) {
        var div = document.createElement('div');
        div.style.background = 'white';
        div.style.padding = '10px';
        div.style.margin = '8px 0';
        div.style.borderRadius = '10px';
        div.style.borderLeft = '4px solid #ff6b9d';
        div.innerHTML = '<strong style="color: #ff4081;">' + (index + 1) + '. ' + item.question + '</strong><br>' + item.answer;
        list.appendChild(div);
    });
    hideAll();
    document.getElementById('yesResponses').classList.remove('hidden');
}

function showNoAndThinkAgain() {
    var radioName = 'no5Radio';
    if (!currentSelection[radioName]) {
        showPopup('😤 Select an answer first!');
        return;
    }
    noResponses.push(currentSelection[radioName]);
    var list = document.getElementById('noResponsesList');
    list.innerHTML = '';
    noResponses.forEach(function(item, index) {
        var div = document.createElement('div');
        div.style.background = 'white';
        div.style.padding = '10px';
        div.style.margin = '8px 0';
        div.style.borderRadius = '10px';
        div.style.borderLeft = '4px solid #ff6b9d';
        div.innerHTML = '<strong style="color: #ff4081;">' + (index + 1) + '. ' + item.question + '</strong><br>' + item.answer;
        list.appendChild(div);
    });
    hideAll();
    document.getElementById('thinkAgain').classList.remove('hidden');
    celebrate();
}

function goToMainPage() {
    timerStarted = false;
    currentSelection = {};
    if (timerId) clearInterval(timerId);
    var yesBtn = document.getElementById('yes1');
    yesBtn.style.position = 'relative';
    yesBtn.style.left = 'auto';
    yesBtn.style.top = 'auto';
    hideAll();
    document.getElementById('page1').classList.remove('hidden');
    document.getElementById('timerMsg').style.display = 'none';
    document.getElementById('countdown').style.display = 'none';
}

function startNoPath() {
    currentSelection = {};
    hideAll();
    document.getElementById('noQ1').classList.remove('hidden');
}

function successPage() {
    var list = document.getElementById('finalYesResponsesList');
    list.innerHTML = '';
    yesResponses.forEach(function(item, index) {
        var div = document.createElement('div');
        div.style.background = 'white';
        div.style.padding = '10px';
        div.style.margin = '8px 0';
        div.style.borderRadius = '10px';
        div.style.borderLeft = '4px solid #ff6b9d';
        div.innerHTML = '<strong style="color: #ff4081;">' + (index + 1) + '. ' + item.question + '</strong><br>' + item.answer;
        list.appendChild(div);
    });
    hideAll();
    document.getElementById('success').classList.remove('hidden');
    celebrate();
}

function celebrate() {
    var colors = ['#ff6b9d', '#ff4081', '#ffcc00', '#ffcce9', '#ff99cc'];
    for (var i = 0; i < 50; i++) {
        setTimeout(function() {
            var confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.left = (Math.random() * window.innerWidth) + 'px';
            confetti.style.top = '-10px';
            document.body.appendChild(confetti);
            setTimeout(function() { confetti.remove(); }, 3000);
        }, i * 50);
    }
    for (var j = 0; j < 30; j++) {
        setTimeout(createEmoji, j * 100);
    }
}

function hideAll() {
    document.getElementById('page1').classList.add('hidden');
    document.getElementById('timerQ1').classList.add('hidden');
    document.getElementById('timerQ2').classList.add('hidden');
    document.getElementById('timerQ3').classList.add('hidden');
    document.getElementById('timerQ4').classList.add('hidden');
    document.getElementById('timerQ5').classList.add('hidden');
    document.getElementById('timerResponses').classList.add('hidden');
    document.getElementById('yesQ1').classList.add('hidden');
    document.getElementById('yesQ2').classList.add('hidden');
    document.getElementById('yesQ3').classList.add('hidden');
    document.getElementById('yesQ4').classList.add('hidden');
    document.getElementById('yesQ5').classList.add('hidden');
    document.getElementById('yesResponses').classList.add('hidden');
    document.getElementById('noQ1').classList.add('hidden');
    document.getElementById('noQ2').classList.add('hidden');
    document.getElementById('noQ3').classList.add('hidden');
    document.getElementById('noQ4').classList.add('hidden');
    document.getElementById('noQ5').classList.add('hidden');
    document.getElementById('noResponses').classList.add('hidden');
    document.getElementById('thinkAgain').classList.add('hidden');
    document.getElementById('success').classList.add('hidden');
}
