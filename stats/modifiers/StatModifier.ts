import { StatEnum } from "../StatEnum";
import { ModifiedValue } from "./ModifiedValue";

export abstract class StatModifier {

    constructor(public value: number, public type: StatEnum) { }

    public abstract changeValue(modifiedValue : ModifiedValue): void ;
}