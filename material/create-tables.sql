DROP TABLE IF EXISTS smurfs;

CREATE TABLE smurfs
(
    id SERIAL PRIMARY KEY,
    name TEXT
);

INSERT INTO smurfs(name)
VALUES ('Papa Schlumpf'),('Schlumpfine'),('Schlaubi Schlumpf'),('Opa Schlumpf'),('Gargamel');