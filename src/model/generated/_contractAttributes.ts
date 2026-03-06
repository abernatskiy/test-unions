import assert from "assert"
import * as marshal from "./marshal"

export class ContractAttributes {
    public readonly isTypeOf = 'ContractAttributes'
    private _contractAddress!: string

    constructor(props?: Partial<Omit<ContractAttributes, 'toJSON'>>, json?: any) {
        Object.assign(this, props)
        if (json != null) {
            this._contractAddress = marshal.string.fromJSON(json.contractAddress)
        }
    }

    get contractAddress(): string {
        assert(this._contractAddress != null, 'uninitialized access')
        return this._contractAddress
    }

    set contractAddress(value: string) {
        this._contractAddress = value
    }

    toJSON(): object {
        return {
            isTypeOf: this.isTypeOf,
            contractAddress: this.contractAddress,
        }
    }
}
