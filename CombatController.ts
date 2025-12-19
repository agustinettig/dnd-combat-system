import { AdditiveStatModifier } from "./stats/modifiers/AdditiveStatModifier";
import { MultiplicativeStatModifier } from "./stats/modifiers/MultiplicativeStatModifier";
import { StatEnum } from "./stats/StatEnum";
import { StatSystem } from "./stats/StatSystem";

const player1 = new StatSystem();
const player2 = new StatSystem();

player1.generateRandomStats();
player2.generateRandomStats();

player1.addModifier(new AdditiveStatModifier(5, StatEnum.Strenght));
player1.addModifier(new MultiplicativeStatModifier(10, StatEnum.Strenght));

const player1AttackStat = StatEnum.Strenght;

function printGame() {
    console.log("Player1: ");
    console.log(player1.printStats());
    console.log("Player2: ");
    console.log(player2.printStats());
}

function combat() {
    console.log('Player1 is attacking!')
    if(tryToHit(player1, StatEnum.Strenght, player2)) {
        console.log(`It hits!`);
        causeDamage(player1, StatEnum.Strenght, player2);
    } else {
        console.log(`It misses!`);
    }

    if (player2.getStat(StatEnum.Hp).value > 0) {
        setTimeout(combat, 100);
    }
    
}

function tryToHit(attacker: StatSystem, attackerMainStat: StatEnum, defender: StatSystem) : boolean{
    const defenseValue = defender.getStat(StatEnum.ArmorClass).value;

    const roll = Math.floor(Math.random() * 20 + 1);
    const score = attacker.getStatScore(attackerMainStat);
    console.log(`Attacker base stat: ${attacker.getStat(attackerMainStat).value}`);
    console.log(`Roll ${roll} + score ${score} vs AC ${defenseValue}`);

    return (roll + score) >= defenseValue;
}

function causeDamage(attacker: StatSystem, attackerMainStat: StatEnum, defender: StatSystem): void {
    const damageRoll = Math.floor(Math.random() * 6 + 1);
    const score = attacker.getStatScore(attackerMainStat);
    console.log(`Damage roll ${damageRoll} + score ${score}`);
    const damage = Math.max(0 , damageRoll + score);
    console.log(`Causing ${damage} damage`);
    defender.takeDamage(damage);
    console.log(`Defender current HP: ${defender.getStat(StatEnum.Hp).value}`);

}

printGame();
combat();