import { DomainEvent } from "../../DomainEvent";

export class GuitarCreatedEvent extends DomainEvent {
  static readonly EVENT_NAME = "guitar_created";
  
  constructor(
      readonly guitarId: number,
      readonly model: string,
      readonly year: number,
      eventId?: string,
      occurredOn?: Date,
      attemps?: number
    ) {
        super(GuitarCreatedEvent.EVENT_NAME, "Guitarra Creada", 3, eventId, occurredOn, attemps)
    }

    toPrimitives() {
        return {
            eventId : this.eventId,
            eventName : this.eventName,
            displayName : this.displayName,
            occurredOn : this.occurredOn.toISOString(),
            attempts : this.attempts,
            maxAttempts : this.attempts,
            guitarId : this.guitarId,
            model : this.model,
            year : this.year,
        }
    }
}
