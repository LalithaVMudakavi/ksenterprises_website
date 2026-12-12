
// import { MongoClient } from 'mongodb'
// import dns from 'node:dns'

// if (process.env.NODE_ENV === 'development') {
//   dns.setServers(['8.8.8.8', '8.8.4.4'])
// }

// const uri = process.env.MONGODB_URI
// const dbName = process.env.MONGODB_DB

// if (!uri) {
//   throw new Error('Please add MONGODB_URI to .env.local')
// }

// if (!dbName) {
//   throw new Error('Please add MONGODB_DB to .env.local')
// }

// const options = {}

// let client: MongoClient
// let clientPromise: Promise<MongoClient>

// declare global {
//   var _mongoClientPromise: Promise<MongoClient> | undefined
// }

// if (process.env.NODE_ENV === 'development') {
//   if (!global._mongoClientPromise) {
//     client = new MongoClient(uri, options)
//     global._mongoClientPromise = client.connect()
//   }

//   clientPromise = global._mongoClientPromise
// } else {
//   client = new MongoClient(uri, options)
//   clientPromise = client.connect()
// }

// export default clientPromise




import { MongoClient } from 'mongodb'

const uri = process.env.MONGODB_URI
const dbName = process.env.MONGODB_DB

if (!uri) {
  throw new Error('Please add MONGODB_URI to environment variables')
}

if (!dbName) {
  throw new Error('Please add MONGODB_DB to environment variables')
}

const options = {
  tls: true,
  serverSelectionTimeoutMS: 15000,
}

let client: MongoClient
let clientPromise: Promise<MongoClient>

declare global {
  var _mongoClientPromise: Promise<MongoClient> | undefined
}

if (process.env.NODE_ENV === 'development') {
  if (!global._mongoClientPromise) {
    client = new MongoClient(uri, options)
    global._mongoClientPromise = client.connect()
  }

  clientPromise = global._mongoClientPromise
} else {
  if (!global._mongoClientPromise) {
    client = new MongoClient(uri, options)
    global._mongoClientPromise = client.connect()
  }

  clientPromise = global._mongoClientPromise
}

export default clientPromise