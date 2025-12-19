import { ModifiedValue } from "./modifiers/ModifiedValue";
import { StatModifier } from "./modifiers/StatModifier";
import { Stat } from "./Stat";
import { StatEnum } from "./StatEnum";

export class StatSystem {

    public stats: Stat[] = [];
    private modifiers: StatModifier[] = [];

    constructor() {
        const a = Object.keys(StatEnum).filter(key => !isNaN(Number(StatEnum[key])));
        for (const value in Object.values(a)) {
            this.stats.push({
                value: 0,
                type: StatEnum[value as keyof typeof StatEnum]
            });
        }
    }

    getStat(type: StatEnum): Stat {
        return this.stats[type];
    }

    getStatScore(type: StatEnum): number {
        const stat = this.getStat(type);

        const modifiedValue = new ModifiedValue(stat.value);


        this.modifiers.forEach(modifier => {
            if(modifier.type == type) {
                modifier.changeValue(modifiedValue);
            }
        });
        
        const score = (modifiedValue.moddedValue - 10)/2;
        console.log(`Old stat: ${stat.value} | modded stat ${modifiedValue.moddedValue}`);

        return Math.floor(score);
    }

    addModifier(modifier: StatModifier): void {
        this.modifiers.push(modifier);
    }

    takeDamage(damageAmmount: number) {
        this.getStat(StatEnum.Hp).value = Math.max(0, this.getStat(StatEnum.Hp).value - damageAmmount);
    }

    // all methods bellow are for tests purpose only

    generateRandomStats(): void {
        this.stats.map(stat => {
            stat.value = Math.floor(Math.random() * 20 + 1);
            return stat;
        });
        this.getStat(StatEnum.Hp).value = this.getStat(StatEnum.MaxHp).value;
        this.getStat(StatEnum.Mp).value = this.getStat(StatEnum.MaxMp).value;
    }

    printStats() {
        this.stats.forEach(stat => console.log(stat));
    }
}
