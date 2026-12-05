
import { MongoClient } from "mongodb";

const getMongoConfig = () => {
  const url = process.env.DELIVERY_SHOP_DB_URL;
  const dbName = process.env.DELIVERY_SHOP_DB_NAME;

  if (!url || !dbName) {
    throw new Error(
      "В .env не заданы DELIVERY_SHOP_DB_URL или DELIVERY_SHOP_DB_NAME",
    );
  }

  return { url, dbName };
};

// Подключение храним в globalThis
const globalForMongo = globalThis as unknown as {
  mongoClientPromise?: Promise<MongoClient>;
};

// Создаём подключение
const connect = () => {
  const { url } = getMongoConfig();

  const promise = new MongoClient(url).connect();

  promise.catch(() => {
    if (globalForMongo.mongoClientPromise === promise) {
      globalForMongo.mongoClientPromise = undefined;
    }
  });

  return promise;
};

// Получаем существующее подключение или создаём новое
export const getMongoClient = () => {
  if (!globalForMongo.mongoClientPromise) {
    globalForMongo.mongoClientPromise = connect();
  }

  return globalForMongo.mongoClientPromise;
};

export const getDb = async () => {
  const { dbName } = getMongoConfig();
  const client = await getMongoClient();

  return client.db(dbName);
};
