CREATE TABLE synthetic_probe (
    id integer PRIMARY KEY,
    label varchar(255)
);

INSERT INTO synthetic_probe (id, label) VALUES (1, 'synthetic');
GRANT SELECT ON synthetic_probe TO finventory_runtime;
