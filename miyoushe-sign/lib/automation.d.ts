import { createAccounts, GameRole, Passport } from './accounts';
export declare function runAutoPassport(passport: Passport, roles: GameRole[], date: string, accounts: ReturnType<typeof createAccounts>, attempted: Map<string, {
    date: string;
    count: number;
}>, active: Set<string>, signRole: (role: GameRole) => Promise<{
    text?: string;
    retry: boolean;
}>, runCommunitySign: (role: GameRole) => Promise<string | void>): Promise<string[]>;
