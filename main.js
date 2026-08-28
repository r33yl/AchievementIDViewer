if (AchievementID === undefined) var AchievementID = {};

AchievementID.name = 'Achievement ID Viewer';
AchievementID.ID = 'achievement_id_viewer';
AchievementID.version = '1.3';

AchievementID.TAG_COLOR = '#0fe';

AchievementID.launch = function () {

	//***********************************
	//    INIT
	//***********************************

	AchievementID.init = function () {
		AchievementID.isLoaded = true;
		AchievementID.patchCrateTooltip();
	};

	//***********************************
	//    PATCH TOOLTIP
	//***********************************

	AchievementID.patchCrateTooltip = function () {
		if (typeof Game === 'undefined' || typeof Game.crateTooltip !== 'function') return;

		if (Game.crateTooltip._patchedForAchievementID) {
			Game.crateTooltip = Game.crateTooltip._originalFn;
		}

		const baseFn = Game.crateTooltip;

		Game.crateTooltip = function (what, context) {
			let html = '';
			try {
				html = baseFn.call(this, what, context);
			} catch (e) {
				return '';
			}

			if (what && typeof what.id === 'number') {
				const idTag = `<div class="tag" style="background-color:${AchievementID.TAG_COLOR};">ID: ${what.id}</div>`;

				if (html.includes('<div class="tag"')) {
					html = html.replace('<div class="tag"', idTag + '<div class="tag"');
				} else {
					const closeIdx = html.lastIndexOf('</div>');
					if (closeIdx !== -1) {
						html = html.slice(0, closeIdx) + idTag + html.slice(closeIdx);
					} else {
						html += idTag;
					}
				}
			}

			return html;
		};

		Game.crateTooltip._patchedForAchievementID = true;
		Game.crateTooltip._originalFn = baseFn;
	};


	//***********************************
	//    MOD INITIALIZATION ON GAME READY
	//***********************************

	function waitForGameReady() {
		if (Game && Game.ready) {
			Game.registerMod(AchievementID.ID, AchievementID);
		} else {
			setTimeout(waitForGameReady, 500);
		}
	}

	waitForGameReady();
};

AchievementID.launch();
