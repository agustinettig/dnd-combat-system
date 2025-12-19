import { ModifiedValue } from "./ModifiedValue";
import { StatModifier } from "./StatModifier";

export class MultiplicativeStatModifier extends StatModifier {

    public changeValue(modifiedValue: ModifiedValue): void {
        modifiedValue.moddedValue += (this.value/100) * modifiedValue.initialValue;
    }

}