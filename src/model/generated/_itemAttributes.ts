import {VaultAttributes} from "./_vaultAttributes"
import {ContractAttributes} from "./_contractAttributes"

export type ItemAttributes = VaultAttributes | ContractAttributes

export function fromJsonItemAttributes(json: any): ItemAttributes {
    switch(json?.isTypeOf) {
        case 'VaultAttributes': return new VaultAttributes(undefined, json)
        case 'ContractAttributes': return new ContractAttributes(undefined, json)
        default: throw new TypeError('Unknown json object passed as ItemAttributes')
    }
}
