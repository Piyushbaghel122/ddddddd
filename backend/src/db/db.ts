import mongoose, { type Connection } from "mongoose";

const DEFAULT_DATABASE_NAMES = Array.from(
  { length: 10 },
  (_, index) => `piyush_db_${String(index + 1).padStart(2, "0")}`,
);

const databaseConnections = new Map<string, Connection>();

function getMongoUrl() {
  return (
    process.env.MONGODB_URI ??
    process.env.mongoDB ??
    "mongodb://127.0.0.1:27017"
  );
}

function getDatabaseNames() {
  const configuredNames = process.env.MONGODB_DATABASES?.split(",")
    .map((name) => name.trim())
    .filter(Boolean);

  if (!configuredNames?.length) {
    return DEFAULT_DATABASE_NAMES;
  }

  if (configuredNames.length !== 10) {
    throw new Error("MONGODB_DATABASES must contain exactly 10 database names");
  }

  return configuredNames;
}

async function initializeDatabase(connection: Connection, databaseName: string) {
  const systemCollection = connection.collection("_system");

  await systemCollection.updateOne(
    { key: "database_initialized" },
    {
      $set: {
        databaseName,
        initializedAt: new Date(),
      },
    },
    { upsert: true },
  );
}

export async function connectionDB() {
  const mongoUrl = getMongoUrl();
  const databaseNames = getDatabaseNames();
  const [primaryDatabase, ...secondaryDatabases] = databaseNames;

  await mongoose.connect(mongoUrl, {
    dbName: primaryDatabase,
    maxPoolSize: 5,
  });

  databaseConnections.set(primaryDatabase, mongoose.connection);

  const secondaryConnections = await Promise.all(
    secondaryDatabases.map(async (databaseName) => {
      const connection = await mongoose
        .createConnection(mongoUrl, {
          dbName: databaseName,
          maxPoolSize: 3,
        })
        .asPromise();

      databaseConnections.set(databaseName, connection);
      return [databaseName, connection] as const;
    }),
  );

  await Promise.all([
    initializeDatabase(mongoose.connection, primaryDatabase),
    ...secondaryConnections.map(([databaseName, connection]) =>
      initializeDatabase(connection, databaseName),
    ),
  ]);

  console.log(`Connected to ${databaseConnections.size} MongoDB databases`);
  return databaseConnections;
}

export function getDatabaseConnection(databaseName: string) {
  const connection = databaseConnections.get(databaseName);

  if (!connection) {
    throw new Error(`MongoDB database is not connected: ${databaseName}`);
  }

  return connection;
}

export const conntionDB = connectionDB;
