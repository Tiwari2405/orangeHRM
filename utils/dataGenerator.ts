import { faker } from '@faker-js/faker';

export class RandomDataUtil {
    // ==================== Person ====================

    static getFirstName(): string {
        return faker.person.firstName();
    }

    static getLastName(): string {
        return faker.person.lastName();
    }

    static getFullName(): string {
        return faker.person.fullName();
    }
}