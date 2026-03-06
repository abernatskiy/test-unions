import {Entity as Entity_, Column as Column_, PrimaryColumn as PrimaryColumn_, BigIntColumn as BigIntColumn_} from "@subsquid/typeorm-store"
import * as marshal from "./marshal"
import {ItemAttributes, fromJsonItemAttributes} from "./_itemAttributes"

@Entity_()
export class Allocation {
    constructor(props?: Partial<Allocation>) {
        Object.assign(this, props)
    }

    @PrimaryColumn_()
    id!: string

    @BigIntColumn_({nullable: false})
    amount!: bigint

    @Column_("jsonb", {transformer: {to: obj => obj.toJSON(), from: obj => obj == null ? undefined : fromJsonItemAttributes(obj)}, nullable: false})
    attributes!: ItemAttributes
}
