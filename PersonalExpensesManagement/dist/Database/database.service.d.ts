export declare class DatabaseService {
    private client;
    connect(): Promise<void>;
    getDb(databaseName: string): import("mongodb").Db;
    close(): Promise<void>;
}
