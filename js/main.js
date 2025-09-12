var game_started = false;
var update_time;

function init_game() {

	splash_animation = new SplashScene();
	gamestate = new GameState();
	undyne = new Undyne();
	box = new Box();
	heart = new Heart();
	menu = new Menu();

	gameplay_stage.addChild(hp_text);
	gameplay_stage.addChild(time_text);
	gameplay_stage.addChild(love_text);

	start_game();

}

function start_game() {
	if (game_started == false) {
		game_started = true;
		update_time = new Date().getTime();
		requestAnimationFrame(update);
	}
}

function stop_game() {

	game_started = false;

}

var actionUIVisible = false;

// 攻撃パターン切り替え時に呼び出す
function showActionUI() {
	actionUIVisible = true;
	// UI表示処理（例: DOMでボタンを表示）
	const ui = document.getElementById('action-ui');
	if (ui) ui.style.display = 'block';
}

function hideActionUI() {
	actionUIVisible = false;
	const ui = document.getElementById('action-ui');
	if (ui) ui.style.display = 'none';
}

// UIボタン押下時のコールバック
function onActionSelected(action) {
	hideActionUI();
	// 次の攻撃パターンへ
	nextAttackPattern(action);
}

function nextAttackPattern(action) {
	// action: "attack", "check", "item", "run"
	// ここで次の攻撃パターン処理を実装
	if (gamestate) gamestate.nextPattern(action);
}

// main game loop
function update() {

	if (game_started == true) requestAnimationFrame(update);

	var current_time = new Date().getTime();
	var delta_ms = clamp(current_time - update_time, 0, 100);

	update_time = current_time;

	scene.update(delta_ms);

	// 攻撃パターン切り替えタイミングでUI表示
	if (scene.shouldShowActionUI && !actionUIVisible) {
		showActionUI();
	}

	render();

}




window.onload = function() {

	setup_rendering();
	start_preload();

	// UIボタンのイベントリスナー設定
	const actions = ["attack", "check", "item", "run"];
	actions.forEach(action => {
		const btn = document.getElementById(`action-${action}`);
		if (btn) {
			btn.onclick = () => onActionSelected(action);
		}
	});
}
