import { Service } from '@angular/core';

@Service()
export class Subscribers {

    subscribers = [
        { name: "Martina Musterfrau", followed: true, followsYou: true },
        { name: "Paul Platzhalter", followed: true, followsYou: false },
        { name: "Regina Reservierung", followed: false, followsYou: true },
        { name: "Bernhard Beispiel", followed: false, followsYou: false },
        { name: "Michael Müller", followed: true, followsYou: true },
    ];

}
