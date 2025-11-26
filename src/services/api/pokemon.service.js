import { useBaseService } from "./base.service";

export function usePokemonService() {
    const baseService = useBaseService('/pokemon')

    return {
        ...baseService
    }
}