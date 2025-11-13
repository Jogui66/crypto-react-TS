import { z } from "zod"
import { CryptoCurrencyResponseSchema, CryptoPriceSchema, CurrencySchema, PairShcema } from "../schema/crypto-schema"

CurrencySchema

export type Currency = z.infer<typeof CurrencySchema>
export type CryptoCurrency = z.infer<typeof CryptoCurrencyResponseSchema>
export type Pair = z.infer<typeof PairShcema>
export type CryptoPrice = z.infer<typeof CryptoPriceSchema>