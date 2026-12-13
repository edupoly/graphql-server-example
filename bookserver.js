import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';

var books = [
    {
        "id": "1",
        "title": "The Hitchhiker's Guide",
        "author": "Douglas Adams"
      },
      {
        "id": "2",
        "title": "Pride and Prejudice",
        "author": "Jane Austen"
      },
      {
        "id": "3",
        "title": "1984",
        "author": "George Orwell"
      },
      {
        "id": "4",
        "title": "To Kill a Mockingbird",
        "author": "Harper Lee"
      },
      {
        "id": "5",
        "title": "The Lord of the Rings",
        "author": "J.R.R. Tolkien"
      },
      {
        "id": "6",
        "title": "The Catcher in the Rye",
        "author": "J.D. Salinger"
      },
        {
        "id": "7",
        "title": "Dune",
        "author": "Frank Herbert"
      },
        {
        "id": "8",
        "title": "The Shining",
        "author": "Stephen King"
      },
        {
        "id": "9",
        "title": "Moby-Dick",
        "author": "Herman Melville"
      },
        {
        "id": "10",
        "title": "The Great Gatsby",
        "author": "F. Scott Fitzgerald"
      }
];

const typeDefs = `
    type Book {
        title: String
        author: String
        id:ID
    }
    
    type Query {
        getAllBooks: [Book]
        getBookById(id:ID!):Book
    }
    type Mutation {
        createBook(title:String!,author:String):Book
        deleteBook(id:ID!):Book
        updateBook(title:String!,author:String,id:ID!):Book
    }
`;

const resolvers = {
    Query: {
      getAllBooks: () => books,
      getBookById(_,args){
        return books.find(book=>book.id===args.id)
      }
    },
    Mutation:{
      createBook:(_,args)=>{
        books.push({
          title:args.title,
          author:args.author,
          id:(books[books.length-1].id)+1
        })
        return newBook
      },
      deleteBook:(_,args)=>{
          var x;
          books.some((book,i)=>{
              if(book.id===args.id){
                  x = books.splice(i,1)
                  return true
              }
          })
          return x
      },
      updateBook:(_,args)=>{
          var updatedBooks = books.map((book)=>{
              if(book.id===args.id){
                  return args
              }
              return book
          })
          books=updatedBooks
          return args
      }
    }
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