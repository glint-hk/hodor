SELECT
    r.role_name,
    c.display_name,
    COALESCE(vote_counts.vote_count, 0) AS vote_count,
    RANK() OVER (
        PARTITION BY r.role_id
        ORDER BY COALESCE(vote_counts.vote_count, 0) DESC
    ) AS rank_in_role
FROM roles r
JOIN candidates c
    ON c.role_id = r.role_id
LEFT JOIN (
    SELECT
        role_id,
        candidate_id,
        COUNT(*) AS vote_count
    FROM votes
    GROUP BY role_id, candidate_id
) AS vote_counts
    ON vote_counts.role_id = r.role_id
   AND vote_counts.candidate_id = c.candidate_id
WHERE c.is_disqualified = FALSE
ORDER BY
    r.display_order ASC,
    vote_count DESC,
    c.display_name ASC;
