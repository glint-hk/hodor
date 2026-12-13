import { ROLES } from './roles';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5001"; 

const generateCandidates = (role, count) => {
  return Array.from({ length: count }).map((_, i) => {
    // Check if this is a Senate role
    const isSenate = role === ROLES.SENATE;

    return {
      id: `${role.replace(/[^a-zA-Z]/g, '')}_${i}`,
      name: `${role} Candidate ${i + 1}`,
      // Senate gets a simple tagline, others get a longer text
      manifesto: isSenate 
        ? "Representing the voice of the batch." 
        : "My vision involves sustainable campus growth and digital integration.",
      
      // CRITICAL CHANGE: No PDF URL for Senate
      manifestoUrl: isSenate ? null : `${API_BASE_URL}/uploads/sample_manifesto.pdf`,
      
      photo: `https://api.dicebear.com/7.x/avataaars/svg?seed=${role}${i}`,
      role: role
    };
  });
};

export const DB_CANDIDATES = {
  [ROLES.PRESIDENT]: generateCandidates(ROLES.PRESIDENT, 3),
  [ROLES.TREASURER]: generateCandidates(ROLES.TREASURER, 3),
  [ROLES.MESS]: generateCandidates(ROLES.MESS, 4),
  [ROLES.CULTURAL]: generateCandidates(ROLES.CULTURAL, 3),
  [ROLES.EVENTS]: generateCandidates(ROLES.EVENTS, 3),
  [ROLES.SPORTS]: generateCandidates(ROLES.SPORTS, 4),
  [ROLES.INFRA]: generateCandidates(ROLES.INFRA, 3),
  [ROLES.SENATE]: generateCandidates(ROLES.SENATE, 25) 
};