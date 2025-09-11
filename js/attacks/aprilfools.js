var af_intro1 = {
	type: "arrow",
	next_time: 3.2,
	arrows: [
		{ direction: "$3", turntype: 0, target_time: 0.8, speed: 80 },
		{ direction: "$3", turntype: 0, target_time: 1.6, speed: 80 },
		{ direction: "$3", turntype: 0, target_time: 2.4, speed: 80 },
	],
	next_sets: ["af_intro2"]
};

var af_intro2 = {
	type: "spear",
	next_time: 3.2,
	buffer_time: 0.4,
	spear_interval: 800,
	next_sets: ["af_ag1"]
};

var af_ag1 = {
	type: "arrow",
	next_time: 6.4,
	arrows: [
		{ direction: "R", turntype: 0, target_time: 0.0, speed: 500 },
		{ direction: "R", turntype: 0, target_time: 0.2, speed: 500 },
		{ direction: "R", turntype: 0, target_time: 0.4, speed: 500 },
		{ direction: "R", turntype: 0, target_time: 0.6, speed: 500 },
		{ direction: "R", turntype: 0, target_time: 0.7, speed: 500 },
		{ direction: "R", turntype: 0, target_time: 0.9, speed: 500 },
		{ direction: "R", turntype: 0, target_time: 1.1, speed: 500 },
		{ direction: "R", turntype: 0, target_time: 1.2, speed: 500 },
		{ direction: "R", turntype: 0, target_time: 1.4, speed: 500 },

		{ direction: "R", turntype: 0, target_time: 1.6, speed: 500 },
		{ direction: "R", turntype: 0, target_time: 1.8, speed: 500 },
		{ direction: "R", turntype: 0, target_time: 2.0, speed: 500 },
		{ direction: "R", turntype: 0, target_time: 2.2, speed: 500 },
		{ direction: "R", turntype: 0, target_time: 2.3, speed: 500 },
		{ direction: "R", turntype: 0, target_time: 2.5, speed: 500 },
		{ direction: "R", turntype: 0, target_time: 2.7, speed: 500 },
		{ direction: "R", turntype: 0, target_time: 2.8, speed: 500 },
		{ direction: "R", turntype: 0, target_time: 3.0, speed: 500 },

		{ direction: "R", turntype: 0, target_time: 3.2, speed: 500 },
		{ direction: "R", turntype: 0, target_time: 3.4, speed: 500 },
		{ direction: "R", turntype: 0, target_time: 3.6, speed: 500 },
		{ direction: "R", turntype: 0, target_time: 3.8, speed: 500 },
		{ direction: "R", turntype: 0, target_time: 3.9, speed: 500 },
		{ direction: "R", turntype: 0, target_time: 4.1, speed: 500 },
		{ direction: "R", turntype: 0, target_time: 4.3, speed: 500 },
		{ direction: "R", turntype: 0, target_time: 4.4, speed: 500 },
		{ direction: "R", turntype: 0, target_time: 4.6, speed: 500 },

		{ direction: "R", turntype: 0, target_time: 4.8, speed: 500 },
		{ direction: "R", turntype: 0, target_time: 5.0, speed: 500 },
		{ direction: "R", turntype: 0, target_time: 5.2, speed: 500 },
		{ direction: "R", turntype: 0, target_time: 5.4, speed: 500 },
		{ direction: "R", turntype: 0, target_time: 5.5, speed: 500 },
		{ direction: "R", turntype: 0, target_time: 5.7, speed: 500 },
		{ direction: "R", turntype: 0, target_time: 5.9, speed: 500 },
		{ direction: "R", turntype: 0, target_time: 6.0, speed: 500 },
		{ direction: "R", turntype: 0, target_time: 6.2, speed: 500 },
	],
	next_sets: ["af_ag2"],
};

var af_ag2 = {
	type: "arrow",
	next_time: 1.6,
	arrows: [
		{ direction: "R", turntype: 0, target_time: 0.0, speed: 500 },
		{ direction: "R", turntype: 0, target_time: 0.2, speed: 500 },
		{ direction: "R", turntype: 0, target_time: 0.4, speed: 500 },
		{ direction: "R", turntype: 0, target_time: 0.6, speed: 500 },
		{ direction: "+0", turntype: 2, target_time: 0.7, speed: 500 },
		{ direction: "R", turntype: 0, target_time: 0.9, speed: 500 },
		{ direction: "R", turntype: 0, target_time: 1.1, speed: 500 },
		{ direction: "+0", turntype: 3, target_time: 1.2, speed: 500 },
		{ direction: "R", turntype: 0, target_time: 1.4, speed: 500 },
	],
	next_sets: ["af_ag2"],
};

// 攻撃終了時にUIボタンを表示する関数
function showBattleOptions(onSelect) {
    const old = document.getElementById('battle-options');
    if (old) old.remove();
    const container = document.createElement('div');
    container.id = 'battle-options';
    container.style.position = 'absolute';
    container.style.left = '50%';
    container.style.top = '70%';
    container.style.transform = 'translate(-50%, 0)';
    container.style.zIndex = 1000;
    const options = [
        { label: 'こうげき', value: 'attack' },
        { label: 'しらべる', value: 'check' },
        { label: 'アイテム', value: 'item' },
        { label: 'にげる', value: 'run' }
    ];
    options.forEach(opt => {
        const btn = document.createElement('button');
        btn.textContent = opt.label;
        btn.style.margin = '0 10px';
        btn.onclick = () => {
            container.remove();
            onSelect(opt.value);
        };
        container.appendChild(btn);
    });
    document.body.appendChild(container);
}

// 攻撃進行管理
function startAttackSequence(attackSetName) {
    const attackSet = window[attackSetName];
    if (!attackSet) return;
    // 攻撃パターンの処理（ここは既存の攻撃処理に合わせてください）
    // 攻撃終了時に showBattleOptions を呼ぶ
    setTimeout(() => {
        showBattleOptions(selected => {
            // 選択後、次の攻撃へ
            if (attackSet.next_sets && attackSet.next_sets.length > 0) {
                startAttackSequence(attackSet.next_sets[0]);
            }
        });
    }, attackSet.next_time * 1000);
}

// ゲーム開始時に呼び出す例
// startAttackSequence('af_intro1');
