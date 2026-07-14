const COLORS = {
  primary: 0x5f01d1,
  dark: 0x171717,
  gray: 0xa3a5a8,
  fileBg: 0xf0f0f0,
  cardBg: 0xf9f9f9,
  cardBorder: 0xe5e5e5,
  white: 0xffffff,
};

class WelcomeScene extends Phaser.Scene {
  constructor() {
    super("Welcome");
  }

  create() {
    const { width, height } = this.scale;

    const cardWidth = 420;
    const cardHeight = 320;
    const cardX = width / 2 - cardWidth / 2;
    const cardY = height / 2 - cardHeight / 2;

    const card = this.add.graphics();
    card.fillStyle(COLORS.cardBg, 1);
    card.fillRoundedRect(cardX, cardY, cardWidth, cardHeight, 16);
    card.lineStyle(1, COLORS.cardBorder, 1);
    card.strokeRoundedRect(cardX, cardY, cardWidth, cardHeight, 16);

    this.add
      .text(width / 2, cardY + 44, "koderAI", {
        fontFamily: "Arial",
        fontSize: "28px",
        fontStyle: "bold",
        color: "#5f01d1",
      })
      .setOrigin(0.5);

    this.add
      .text(width / 2, cardY + 94, "Welcome to your game on koderAI", {
        fontFamily: "Arial",
        fontSize: "15px",
        color: "#171717",
      })
      .setOrigin(0.5);

    this.add
      .text(width / 2, cardY + 118, "Edit main.js to get started.", {
        fontFamily: "Arial",
        fontSize: "13px",
        color: "#a3a5a8",
      })
      .setOrigin(0.5);

    const fileBadge = this.add.graphics();
    fileBadge.fillStyle(COLORS.fileBg, 1);
    fileBadge.fillRoundedRect(width / 2 - 40, cardY + 148, 80, 26, 6);
    this.add
      .text(width / 2, cardY + 161, "main.js", {
        fontFamily: "Courier",
        fontSize: "12px",
        color: "#a3a5a8",
      })
      .setOrigin(0.5);

    const buttonWidth = 160;
    const buttonHeight = 40;
    const buttonX = width / 2 - buttonWidth / 2;
    const buttonY = cardY + 210;

    const button = this.add.graphics();
    button.fillStyle(COLORS.primary, 1);
    button.fillRoundedRect(buttonX, buttonY, buttonWidth, buttonHeight, 8);

    this.add
      .text(width / 2, buttonY + buttonHeight / 2, "Open koderAI", {
        fontFamily: "Arial",
        fontSize: "14px",
        fontStyle: "bold",
        color: "#ffffff",
      })
      .setOrigin(0.5);

    const zone = this.add
      .zone(buttonX, buttonY, buttonWidth, buttonHeight)
      .setOrigin(0)
      .setInteractive({ useHandCursor: true });
    zone.on("pointerup", () => window.open("https://koder.com", "_blank"));
  }
}

new Phaser.Game({
  type: Phaser.AUTO,
  width: 500,
  height: 450,
  parent: "game",
  backgroundColor: "#ffffff",
  scene: [WelcomeScene],
});
