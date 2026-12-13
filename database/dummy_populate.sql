-- Active: 1764223256380@@127.0.0.1@5432@hodor_db
--Users filled with SynapsE memebers

INSERT INTO users (full_name, pgp_id, email, has_voted) VALUES ('HAZEL MARY KAMPAKKARAN', 'PGP41136', 'pgp41136@iiml.ac.in', FALSE);
INSERT INTO users (full_name, pgp_id, email, has_voted) VALUES ('N ASHWIN KUMAR', 'PGP41431', 'pgp41431@iiml.ac.in', FALSE);
INSERT INTO users (full_name, pgp_id, email, has_voted) VALUES ('AYUSH BARYA', 'PGP41068', 'pgp41068@iiml.ac.in', FALSE);
INSERT INTO users (full_name, pgp_id, email, has_voted) VALUES ('KARRI HIMA SATYA HEMANTH', 'PGP41366', 'pgp41366@iiml.ac.in', FALSE);
INSERT INTO users (full_name, pgp_id, email, has_voted) VALUES ('HRISHIKESH KUMAR', 'PGP41137', 'pgp41137@iiml.ac.in', FALSE);
INSERT INTO users (full_name, pgp_id, email, has_voted) VALUES ('MADHUGOGUL P', 'PGP41144', 'pgp41144@iiml.ac.in', FALSE);
INSERT INTO users (full_name, pgp_id, email, has_voted) VALUES ('PRACHI GANDHI', 'PGP41209', 'pgp41209@iiml.ac.in', FALSE);
INSERT INTO users (full_name, pgp_id, email, has_voted) VALUES ('RAMA KRISHNA DOKINA', 'PGP41189', 'pgp41189@iiml.ac.in', FALSE);
INSERT INTO users (full_name, pgp_id, email, has_voted) VALUES ('SANSKAR MAKHIJA', 'PGP41391', 'pgp41391@iiml.ac.in', FALSE);
INSERT INTO users (full_name, pgp_id, email, has_voted) VALUES ('TOSSHAAN THAPAR', 'PGP41513', 'pgp41513@iiml.ac.in', FALSE);

-- PRESIDENT
INSERT INTO candidates (role_id, display_name, tagline, manifesto_url, photo_url) VALUES
((SELECT role_id FROM roles WHERE role_name='President'), 'Rohan Das', 'Lead with intent.', '/uploads/sample_manifesto.pdf', 'https://api.dicebear.com/7.x/bottts/svg?seed=RohanDas'),
((SELECT role_id FROM roles WHERE role_name='President'), 'Sneha Iyer', 'Voice of the batch.', '/uploads/sample_manifesto.pdf', 'https://api.dicebear.com/7.x/bottts/svg?seed=SnehaIyer'),
((SELECT role_id FROM roles WHERE role_name='President'), 'Arjun Mehta', 'Decisions that matter.', '/uploads/sample_manifesto.pdf', 'https://api.dicebear.com/7.x/bottts/svg?seed=ArjunMehta'),
((SELECT role_id FROM roles WHERE role_name='President'), 'Lavanya Rao', 'Progress with purpose.', '/uploads/sample_manifesto.pdf', 'https://api.dicebear.com/7.x/bottts/svg?seed=LavanyaRao');

-- TREASURER
INSERT INTO candidates (role_id, display_name, tagline, manifesto_url, photo_url) VALUES
((SELECT role_id FROM roles WHERE role_name='Treasurer'), 'Kunal Sharma', 'Spend smartly.', '/uploads/sample_manifesto.pdf', 'https://api.dicebear.com/7.x/bottts/svg?seed=KunalSharma'),
((SELECT role_id FROM roles WHERE role_name='Treasurer'), 'Meera Kulkarni', 'Accountable always.', '/uploads/sample_manifesto.pdf', 'https://api.dicebear.com/7.x/bottts/svg?seed=MeeraKulkarni'),
((SELECT role_id FROM roles WHERE role_name='Treasurer'), 'Siddharth Rao', 'Budgets made efficient.', '/uploads/sample_manifesto.pdf', 'https://api.dicebear.com/7.x/bottts/svg?seed=SiddharthRao'),
((SELECT role_id FROM roles WHERE role_name='Treasurer'), 'Pooja Menon', 'Money with integrity.', '/uploads/sample_manifesto.pdf', 'https://api.dicebear.com/7.x/bottts/svg?seed=PoojaMenon');

-- MESS SECRETARY
INSERT INTO candidates (role_id, display_name, tagline, manifesto_url, photo_url) VALUES
((SELECT role_id FROM roles WHERE role_name='Mess Secretary'), 'Ashwin Kumar', 'Better meals daily.', '/uploads/sample_manifesto.pdf', 'https://api.dicebear.com/7.x/bottts/svg?seed=AshwinK'),
((SELECT role_id FROM roles WHERE role_name='Mess Secretary'), 'Riya Sen', 'Taste meets hygiene.', '/uploads/sample_manifesto.pdf', 'https://api.dicebear.com/7.x/bottts/svg?seed=RiyaSen'),
((SELECT role_id FROM roles WHERE role_name='Mess Secretary'), 'Harsh Patel', 'Food that fuels.', '/uploads/sample_manifesto.pdf', 'https://api.dicebear.com/7.x/bottts/svg?seed=HarshPatel');

-- CULTURAL SECRETARY
INSERT INTO candidates (role_id, display_name, tagline, manifesto_url, photo_url) VALUES
((SELECT role_id FROM roles WHERE role_name='Cultural Secretary'), 'Ishita Roy', 'Culture that connects.', '/uploads/sample_manifesto.pdf', 'https://api.dicebear.com/7.x/bottts/svg?seed=IshitaRoy'),
((SELECT role_id FROM roles WHERE role_name='Cultural Secretary'), 'Rahul Sharma', 'Celebrate diversity.', '/uploads/sample_manifesto.pdf', 'https://api.dicebear.com/7.x/bottts/svg?seed=RahulS'),
((SELECT role_id FROM roles WHERE role_name='Cultural Secretary'), 'Tanvi Mehta', 'Moments that matter.', '/uploads/sample_manifesto.pdf', 'https://api.dicebear.com/7.x/bottts/svg?seed=TanviMehta');

-- EVENTS SECRETARY
INSERT INTO candidates (role_id, display_name, tagline, manifesto_url, photo_url) VALUES
((SELECT role_id FROM roles WHERE role_name='Events Secretary'), 'Manish Kapoor', 'Events worth remembering.', '/uploads/sample_manifesto.pdf', 'https://api.dicebear.com/7.x/bottts/svg?seed=ManishK'),
((SELECT role_id FROM roles WHERE role_name='Events Secretary'), 'Shruti Nair', 'Ideas into impact.', '/uploads/sample_manifesto.pdf', 'https://api.dicebear.com/7.x/bottts/svg?seed=ShrutiNair'),
((SELECT role_id FROM roles WHERE role_name='Events Secretary'), 'Akash Jain', 'Execution with energy.', '/uploads/sample_manifesto.pdf', 'https://api.dicebear.com/7.x/bottts/svg?seed=AkashJain');

-- SPORTS SECRETARY
INSERT INTO candidates (role_id, display_name, tagline, manifesto_url, photo_url) VALUES
((SELECT role_id FROM roles WHERE role_name='Sports Secretary'), 'Vikram Singh', 'Fit mind, fit campus.', '/uploads/sample_manifesto.pdf', 'https://api.dicebear.com/7.x/bottts/svg?seed=VikramS'),
((SELECT role_id FROM roles WHERE role_name='Sports Secretary'), 'Sana Malik', 'More play, less delay.', '/uploads/sample_manifesto.pdf', 'https://api.dicebear.com/7.x/bottts/svg?seed=SanaMalik'),
((SELECT role_id FROM roles WHERE role_name='Sports Secretary'), 'Rajeev Nair', 'Teams that win.', '/uploads/sample_manifesto.pdf', 'https://api.dicebear.com/7.x/bottts/svg?seed=RajeevN');

-- INFRASTRUCTURE & IT SECRETARY
INSERT INTO candidates (role_id, display_name, tagline, manifesto_url, photo_url) VALUES
((SELECT role_id FROM roles WHERE role_name='Infrastructure & IT Secretary'), 'Aditi Verma', 'Systems that scale.', '/uploads/sample_manifesto.pdf', 'https://api.dicebear.com/7.x/bottts/svg?seed=AditiVerma'),
((SELECT role_id FROM roles WHERE role_name='Infrastructure & IT Secretary'), 'Karan Patel', 'Tech for convenience.', '/uploads/sample_manifesto.pdf', 'https://api.dicebear.com/7.x/bottts/svg?seed=KaranP'),
((SELECT role_id FROM roles WHERE role_name='Infrastructure & IT Secretary'), 'Ruchi Shah', 'Fix. Improve. Upgrade.', '/uploads/sample_manifesto.pdf', 'https://api.dicebear.com/7.x/bottts/svg?seed=RuchiShah');

-- OFFICE OF THE SENATE (Select up to 7)
INSERT INTO candidates (role_id, display_name, tagline, manifesto_url, photo_url) VALUES
((SELECT role_id FROM roles WHERE role_name='Office of the Senate'), 'Aditya Verma', 'Your voice matters.', '/uploads/sample_manifesto.pdf', 'https://api.dicebear.com/7.x/bottts/svg?seed=AdityaVerma'),
((SELECT role_id FROM roles WHERE role_name='Office of the Senate'), 'Sara Thomas', 'Listen. Act. Deliver.', '/uploads/sample_manifesto.pdf', 'https://api.dicebear.com/7.x/bottts/svg?seed=SaraT'),
((SELECT role_id FROM roles WHERE role_name='Office of the Senate'), 'Manish Patel', 'Stronger representation.', '/uploads/sample_manifesto.pdf', 'https://api.dicebear.com/7.x/bottts/svg?seed=ManishPatel'),
((SELECT role_id FROM roles WHERE role_name='Office of the Senate'), 'Ishita Roy', 'Campus-first approach.', '/uploads/sample_manifesto.pdf', 'https://api.dicebear.com/7.x/bottts/svg?seed=IshitaRoySenate'),
((SELECT role_id FROM roles WHERE role_name='Office of the Senate'), 'Rahul Krishnan', 'Results, not rhetoric.', '/uploads/sample_manifesto.pdf', 'https://api.dicebear.com/7.x/bottts/svg?seed=RahulKS');

