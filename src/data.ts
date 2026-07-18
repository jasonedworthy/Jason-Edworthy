// Original, human-crafted professional copywriting for Jason Edworthy Party Wall Surveyors.
// Adheres strictly to the Party Wall etc. Act 1996, UK surveying standards, and statutory protocols.

export interface ServiceDetail {
  id: string;
  title: string;
  slug: string;
  url: string;
  shortDesc: string;
  fullDesc: string;
  keyPoints: string[];
  iconName: string;
}

export interface PracticeRole {
  title: string;
  url: string;
  roleType: 'building_owner' | 'adjoining_owner' | 'agreed_surveyor' | 'appointed_surveyor';
  description: string;
  statutoryDuty: string;
  keyResponsibility: string;
}

export const NAV_LINKS = [
  { name: 'Home', url: 'https://jason-edworthy.co.uk/' },
  { name: 'Party Wall Disputes', url: 'https://jason-edworthy.co.uk/party-walls-disputes/' },
  { name: 'Boundary Walls', url: 'https://jason-edworthy.co.uk/boundary-walls/' },
  { name: 'Private Right of Way Disputes', url: 'https://jason-edworthy.co.uk/private-right-of-way-disputes/' },
  { name: 'Party Wall Roles', url: 'https://jason-edworthy.co.uk/party-wall-roles/' },
  { name: 'Contact', url: 'https://jason-edworthy.co.uk/contact/' }
];

export const SERVICES: ServiceDetail[] = [
  {
    id: 'party-wall-disputes',
    title: 'Party Wall Disputes',
    slug: 'party-walls-disputes',
    url: 'https://jason-edworthy.co.uk/party-walls-disputes/',
    shortDesc: 'Resolving disagreements when adjoining owners dissent to proposed structural modifications, loft conversions, or extensions under Section 10 of the Act.',
    fullDesc: 'When structural alterations, loft extensions, or excavation works are proposed, Adjoining Owners have the legal right to dissent to the served notice. Under the Party Wall etc. Act 1996, this dissent immediately triggers a statutory "dispute." In this event, appointed surveyors must act impartially to draft, agree, and serve a legally binding Party Wall Award that establishes precise working conditions, safety parameters, and liability for damage.',
    keyPoints: [
      'Statutory resolution under Section 10 of the Act',
      'Preparation of a comprehensive Schedule of Condition',
      'Clear definition of structural execution rights',
      'Equitable allocation of professional surveyor fees'
    ],
    iconName: 'ShieldAlert'
  },
  {
    id: 'boundary-walls',
    title: 'Boundary & Retaining Walls',
    slug: 'boundary-walls',
    url: 'https://jason-edworthy.co.uk/boundary-walls/',
    shortDesc: 'Technical assessment, maintenance agreements, and structural resolution for brickwork, retaining structures, and shared boundary fences.',
    fullDesc: 'Boundary walls and shared garden walls require cautious handling, especially when they support differing ground levels or face decay. The Party Wall etc. Act 1996 outlines specific provisions under Section 1 and Section 2 regarding the repair, rebuilding, raising, or thickening of such dividing structures. Our boundary assessments pair forensic site inspections with historic deed analysis to prevent litigation and establish structural clarity.',
    keyPoints: [
      'Forensic evaluation of shared retaining walls',
      'Resolution of lateral support and structural decay issues',
      'Formal guidance on Section 1 "Line of Junction" notices',
      'Drafting of comprehensive boundary maintenance agreements'
    ],
    iconName: 'Layers'
  },
  {
    id: 'private-right-of-way',
    title: 'Private Right of Way Disputes',
    slug: 'private-right-of-way-disputes',
    url: 'https://jason-edworthy.co.uk/private-right-of-way-disputes/',
    shortDesc: 'Resolving interference, obstruction, and easement arguments involving shared access ways, passages, and private driveways.',
    fullDesc: 'Private Right of Way (ROW) disputes often arise when building extensions, fences, or new developments restrict historical access paths, shared alleys, or vehicle turnarounds. While distinct from pure Party Wall matters, they heavily intersect when building works physically obstruct or alter registered easements. We provide meticulous geometric and historical map analysis to resolve right-of-way conflicts impartially before escalating to county court.',
    keyPoints: [
      'Forensic easement alignment and access mapping',
      'Assessment of "substantial interference" thresholds',
      'Mediation between conflicting private landowners',
      'Strategic support during extension planning phases'
    ],
    iconName: 'Compass'
  },
  {
    id: 'party-wall-roles',
    title: 'Party Wall Roles & Advice',
    slug: 'party-wall-roles',
    url: 'https://jason-edworthy.co.uk/party-wall-roles/',
    shortDesc: 'Expert representation for Building Owners and Adjoining Owners, or serving as a single, neutral Agreed Surveyor.',
    fullDesc: 'The Party Wall etc. Act 1996 outlines a highly structured legal framework requiring distinct roles. Whether you are the party initiating the development (Building Owner) or the party next door whose home faces potential risk (Adjoining Owner), you are entitled to dedicated, expert representation. Alternatively, both parties can appoint a single "Agreed Surveyor" to execute the statutory duties cost-effectively while preserving absolute impartiality.',
    keyPoints: [
      'Dedicated representation for proactive Building Owners',
      'Robust structural protection for Adjoining Owners',
      'Neutral single-surveyor appointments (Agreed Surveyor)',
      'Collaboration between jointly appointed Party Wall specialists'
    ],
    iconName: 'Users'
  }
];

export const WHY_CHOOSE_US = [
  {
    title: 'Rigorous Technical Integrity',
    description: 'We hold extensive qualifications in building construction, structural dynamics, and the nuances of the Party Wall etc. Act 1996. Our surveys are detailed, legally resilient, and engineered to prevent structural failures.'
  },
  {
    title: 'Quasi-Judicial Impartiality',
    description: 'Under Section 10 of the Act, Party Wall Surveyors do not act as partisan advocates. We hold a statutory, quasi-judicial duty to the Act itself. This means we resolve issues with absolute fairness, shielding you from costly litigation.'
  },
  {
    title: 'Schedules of Condition Excellence',
    description: 'Our schedules of condition are highly meticulous, documenting pre-existing hairline cracks, plaster work, and structural status with crystal-clear photography and narrative descriptions, eliminating "new damage" ambiguity.'
  },
  {
    title: 'Efficient Conflict Mitigation',
    description: 'We focus on clear communication and proactive risk management, defusing neighbour tensions before they harden into long-standing disputes, allowing building works to proceed safely and on schedule.'
  }
];

export const PARTY_WALL_ROLES_INFO: PracticeRole[] = [
  {
    title: 'The Building Owner',
    url: 'https://jason-edworthy.co.uk/party-wall-roles/',
    roleType: 'building_owner',
    description: 'The property owner who intends to initiate construction works that fall under the scope of the Party Wall Act. This includes loft conversions, basement digs, extensions, or cutting into shared chimneys.',
    statutoryDuty: 'Required to serve formal written notices to all affected neighbours (Adjoining Owners) at least one to two months before commencing physical works.',
    keyResponsibility: 'Finances the entire statutory process, including the reasonable professional fees of the Adjoining Owner’s surveyor, ensuring the works do not cause damage.'
  },
  {
    title: 'The Adjoining Owner',
    url: 'https://jason-edworthy.co.uk/party-wall-roles/',
    roleType: 'adjoining_owner',
    description: 'The neighbouring freeholder or leaseholder (with a tenancy exceeding one year) whose property shares a wall, boundary line, or lies within the 3m or 6m excavation safety zones.',
    statutoryDuty: 'Entitled to review detailed plans, receive a comprehensive pre-construction Schedule of Condition, and have their structural interests fully protected.',
    keyResponsibility: 'Can consent to the works, or dissent to trigger an independent surveying review. They do not pay surveyor fees unless they act unreasonably.'
  },
  {
    title: 'The Agreed Surveyor',
    url: 'https://jason-edworthy.co.uk/party-wall-roles/',
    roleType: 'agreed_surveyor',
    description: 'A single, independent surveyor appointed by both the Building Owner and Adjoining Owner to administer the Act neutrally. Highly recommended for straightforward domestic extensions.',
    statutoryDuty: 'Acts as a completely impartial statutory tribunal of one, representing neither party but rather the administrative integrity of the Act itself.',
    keyResponsibility: 'Produces a single, objective Party Wall Award, cutting administrative time and statutory costs in half while providing robust protections for both properties.'
  },
  {
    title: 'The Appointed Surveyor',
    url: 'https://jason-edworthy.co.uk/party-wall-roles/',
    roleType: 'appointed_surveyor',
    description: 'When an Adjoining Owner dissents and prefers their own representative, two separate surveyors are appointed. They collaborate to resolve the dispute constructively.',
    statutoryDuty: 'They are legally bound to select a "Third Surveyor" immediately upon appointment to act as an objective referee should any direct deadlock occur.',
    keyResponsibility: 'They compile the joint Schedule of Condition, negotiate structural protections, and co-sign the final legally binding Party Wall Award.'
  }
];
