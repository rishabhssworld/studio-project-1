-- seed.sql: your starting rows, copied from your Milestone 2 data.json.
-- Do not type the id. The database numbers the rows itself.
-- Text goes in single quotes. An apostrophe inside text is written twice (Nana''s).
-- Eight to twelve rows, including your tricky-text item and your long-text item.

-- Example from a different project (do not copy it):
--
-- INSERT INTO books (title, pages, read) VALUES
--   ('The Hobbit', 310, true),
--   ('Anne''s "best" recipes', 120, false);

INSERT INTO updates
(program, stream, date, invitations, cutoffscore, source, reviewed)
VALUES
('OINP', 'Foreign Worker Stream - Eastern Ontario', '2025-12-11', 89, 54, 'https://www.ontario.ca/page/invitations-apply-oinp', false),

('OINP', 'Foreign Worker Stream - Northern Ontario', '2025-12-11', 29, 51, 'https://www.ontario.ca/page/invitations-apply-oinp', false),

('OINP', 'International Student Stream - Eastern Ontario', '2025-12-11', 93, 77, 'https://www.ontario.ca/page/invitations-apply-oinp', false),

('OINP', 'Foreign Worker Stream - Regional Economic Development through Immigration (REDI)', '2025-12-10', 29, 45, 'https://www.ontario.ca/page/invitations-apply-oinp', false),

('OINP', 'Foreign Worker Stream - Healthcare & Early Childhood Education', '2025-12-10', 398, 49, 'https://www.ontario.ca/page/invitations-apply-oinp', false),

('Express Entry', 'French Language Proficiency', '2025-10-06', 4500, 432, 'https://www.canada.ca/en/immigration-refugees-citizenship/corporate/mandate/policies-operational-instructions-agreements/ministerial-instructions/express-entry-rounds/invitations.html?q=371', false),

('Express Entry', 'French Language Proficiency', '2025-03-21', 7500, 379, 'https://www.canada.ca/en/immigration-refugees-citizenship/corporate/mandate/policies-operational-instructions-agreements/ministerial-instructions/express-entry-rounds/invitations.html?q=341', false),

('Express Entry', 'Healthcare and Social Services Occupations', '2025-05-02', 500, 510, 'https://www.canada.ca/en/immigration-refugees-citizenship/corporate/mandate/policies-operational-instructions-agreements/ministerial-instructions/express-entry-rounds/invitations.html?q=345', false),

('RCIP', 'Sudbury - Intake 1', '2025-06-27', 66, 84, 'https://investsudbury.ca/why-sudbury/newcomers/rcip-and-fcip-candidates/', false),

('RCIP', 'Sudbury - Intake 2', '2025-07-18', 77, 83, 'https://investsudbury.ca/why-sudbury/newcomers/rcip-and-fcip-candidates/', false);
