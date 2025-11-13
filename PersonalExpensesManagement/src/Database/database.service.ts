import { MongoClient } from 'mongodb';
import { Injectable } from '@nestjs/common/decorators';
const DB_URL = "mongodb+srv://mass--01mas:5dPDLtppPfp4UDW2@cluster0.ecjsg0g.mongodb.net/kalhaddad "

@Injectable()
export class DatabaseService {
  private client: MongoClient;

  async connect() {
    console.log("MONGODB_URI:", process.env.DB_URL);

    try {
      this.client = new MongoClient(DB_URL);
      await this.client.connect();
      console.log('Connected to database successfully!');
    } catch (error) {
      console.log('error Occur While connection to database', error);
    }
  }
  getDb(databaseName: string) {
    return this.client.db(databaseName);
  }
  async close() {
    await this.client.close();
    console.log('Disconnected Successfully  from database');
  }
}
