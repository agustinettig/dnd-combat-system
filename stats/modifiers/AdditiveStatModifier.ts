import { ModifiedValue } from "./ModifiedValue";
import { StatModifier } from "./StatModifier";

export class AdditiveStatModifier extends StatModifier {

    public changeValue(modifiedValue: ModifiedValue): void {
        modifiedValue.moddedValue += this.value;
    }

}