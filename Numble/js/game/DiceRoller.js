export class DiceRoller {
    roll() {
        return Array.from(
            { length: 6 },
            () => Math.floor(Math.random() * 10)
        );
    }
}