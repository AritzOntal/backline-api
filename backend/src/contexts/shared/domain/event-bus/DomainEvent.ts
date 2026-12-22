export abstract class DomainEvent {
    readonly eventId: string;
    readonly occurredOn: Date;
    attempts: number;

    constructor(
        readonly eventName: string,
        readonly displayName: string,
        readonly maxAttemps: number = 3,
        eventId?: string,
        occurredOn?: Date,
        attempts?: number
    ) {
        this.eventId = eventId ?? crypto.randomUUID();
        this.occurredOn = occurredOn ?? new Date();
        this.attempts = attempts ?? 0;
    }
}