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

    //IMPLEMENTAR toPrimitives()
}
