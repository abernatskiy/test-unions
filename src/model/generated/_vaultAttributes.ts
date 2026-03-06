import assert from "assert"
import * as marshal from "./marshal"

export class VaultAttributes {
    public readonly isTypeOf = 'VaultAttributes'
    private _vaultId!: number

    constructor(props?: Partial<Omit<VaultAttributes, 'toJSON'>>, json?: any) {
        Object.assign(this, props)
        if (json != null) {
            this._vaultId = marshal.int.fromJSON(json.vaultId)
        }
    }

    get vaultId(): number {
        assert(this._vaultId != null, 'uninitialized access')
        return this._vaultId
    }

    set vaultId(value: number) {
        this._vaultId = value
    }

    toJSON(): object {
        return {
            isTypeOf: this.isTypeOf,
            vaultId: this.vaultId,
        }
    }
}
