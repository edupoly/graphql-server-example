import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import { PaymentModel }  from './models/payment.model.js';
import mongoose from 'mongoose';

const mongoUri = "mongodb+srv://rb42:hello123@cluster0.eitlw5l.mongodb.net/Rb42?retryWrites=true&w=majority&appName=Cluster0"
mongoose.connect(mongoUri)

const typeDefs = `
    type Payment {
        username:String,
        amount:Int,
        timestamp:String,
        modeofPayment:String,
        transactionID:String
        id:ID
    }

    type Query {
        getAllPayments: [Payment]
    }

`;

const resolvers = {
    Query: {
      getAllPayments:async ()=>{
        var payments = await PaymentModel.find({})
        return payments
      }
    },
    
};

const server = new ApolloServer({
    typeDefs,
    resolvers,
});
  
const { url } = await startStandaloneServer(server, {
    listen: { port: 4000 },
});

console.log(`🚀  Server ready at: ${url}`);

// updateBook(id:ID!,title:String,author:String):Book