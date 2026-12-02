import React from "react";
import ReactDOM from "react-dom/client";
import "@mantine/core/styles.css";
import "./main.css";
import App from "./App";
import { BrowserRouter } from "react-router";
import { ApolloClient, InMemoryCache, ApolloProvider } from "@apollo/client";
import { MantineProvider } from "@mantine/core";

const client = new ApolloClient({
  uri: "https://apollo.senscritique.com",
  cache: new InMemoryCache(),
});

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
);
root.render(
  <React.StrictMode>
    <MantineProvider>
      <ApolloProvider client={client}>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </ApolloProvider>
    </MantineProvider>
  </React.StrictMode>
);
