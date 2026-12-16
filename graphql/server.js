const { ApolloServer } = require("@apollo/server");
const { expressMiddleware } = require("@as-integrations/express5");
const express = require("express");
const cors = require("cors");

const app = express();

const students = [
  { id: "1", name: "Rahul", age: 20 },
  { id: "2", name: "Aman", age: 21 }
];

const typeDefs = `#graphql
  type Student {
    id: ID!
    name: String!
    age: Int!
  }

  type Query {
    students: [Student!]!
    student(id: ID!): Student
  }

  type Mutation {
    addStudent(name: String!, age: Int!): Student!
  }
`;

const resolvers = {
  Query: {
    students: () => students,

    student: (_, args) => {
      return students.find(s => s.id === args.id);
    }
  },

  Mutation: {
    addStudent: (_, args) => {
      const student = {
        id: String(students.length + 1),
        name: args.name,
        age: args.age
      };

      students.push(student);

      return student;
    }
  }
};

async function startServer() {
  const server = new ApolloServer({
    typeDefs,
    resolvers
  });

  await server.start();

 app.use(
  "/graphql",
  cors(),
  express.json(),
  expressMiddleware(server)
);

  app.listen(4000, () => {
    console.log("Server running at http://localhost:4000/graphql");
  });
}

startServer();
