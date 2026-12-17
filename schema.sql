-- schema.sql: the shape of your data. Run it ONCE against an empty database.
-- Write one column for each field of your items, from the table in notebook 1.2.
-- Every table needs a primary key. Add NOT NULL and DEFAULT where your plan says so.

-- Example from a different project (do not copy it):
--
CREATE TABLE updates (
    id SERIAL PRIMARY KEY,
    program TEXT NOT NULL,
    stream TEXT NOT NULL,
    date DATE NOT NULL,
    invitations INTEGER NOT NULL,
    cutoffscore INTEGER DEFAULT NULL,
    source TEXT NOT NULL DEFAULT '',
    reviewed BOOLEAN NOT NULL DEFAULT false
);

-- YOUR CODE
