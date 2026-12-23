const DECODER_RECLAIMED_ERROR_NAME = "QuotaExceededError";

export function isDecoderReclaimedError(err: unknown): boolean {
    return (err as Error | undefined)?.name === DECODER_RECLAIMED_ERROR_NAME;
}
