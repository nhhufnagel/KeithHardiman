/**
 * Canonical engagements list (speeches, panels, media, appearances).
 * Edit this file to add or change entries — no content-collection loader required.
 */
export type Engagement = {
	date: string;
	title: string;
	venue: string;
	type?: string;
	notes: string;
	status?: string;
	link?: string;
	videoUrl?: string;
	links?: { label: string; url: string }[];
};

/**
 * Date (YYYY-MM-DD) the engagements list was last updated — by the monthly
 * automated scan or a manual edit. Surfaced as "Last updated" on the
 * Engagements page. Bump this whenever entries are added or changed.
 */
export const engagementsUpdatedAt = '2026-06-10';

export const engagements: Engagement[] = [
	{
		date: '2026-06-02',
		title: 'CIO Panel',
		venue: 'AFCEA TechNet Cyber 2026 — Baltimore Convention Center, Baltimore, MD',
		type: 'Panel Discussion',
		status: 'confirmed',
		notes:
			'Hardiman participated in a CIO panel at AFCEA TechNet Cyber 2026 (June 2-4, 2026). Conference theme: "Dominating the Digital Battlespace: Confidence, Speed, Precision." Full panel session recording available.',
		link: 'https://events.afcea.org/afceacyber26/Public/enter.aspx',
		videoUrl: 'https://www.youtube.com/live/mlp2CR-Fdww',
	},
	{
		date: '2026-04-14',
		title: 'Welcome',
		venue: 'DoD Mission Partner Environment (MPE) Summit 26-1 / NCSI',
		type: 'Welcome Remarks',
		status: 'confirmed',
		notes:
			'Agenda shows Hardiman delivering the 8:05-8:15 welcome. Event registration page shows dates April 14-16, 2026 in Fort Lauderdale, Florida.',
		link: 'https://www.ncsi.com/event/mpe/agenda/',
	},
	{
		date: '2026-03-30',
		title: 'Keith Hardiman appointed deputy CIO for Air Force, Space Force',
		venue: 'DefenseScoop',
		type: 'News profile / appointment coverage',
		notes:
			'News coverage of the deputy CIO appointment for the Department of the Air Force and Space Force.',
		link: 'https://defensescoop.com/2026/03/30/air-force-cio-keith-hardiman/',
	},
	{
		date: '2026-03-26',
		title: "DoD IT leaders push 'smarter not harder' enterprise cyber workforce system",
		venue: 'Federal News Network',
		type: 'Article / panel coverage',
		notes: 'Defense reporting on enterprise cyber workforce themes discussed by DOD IT leaders.',
		link: 'https://federalnewsnetwork.com/defense-news/2026/03/dod-it-leaders-push-smarter-not-harder-enterprise-cyber-workforce-system/',
	},
	{
		date: '2026-03-25',
		title: 'DoD CIO Office Promises Enterprise-Wide Cyber Talent Management System',
		venue: 'AFCEA SIGNAL',
		type: 'Article / panel coverage',
		notes: 'SIGNAL Media article on cyber talent management and related panel discussion.',
		link: 'https://www.afcea.org/signal-media/cyber-edge/dow-cio-office-promises-enterprise-wide-cyber-talent-management-system',
	},
	{
		date: '2026-03-25',
		title: 'Implementation of DoD 8140 - Deploying an Agile, Capable, and Ready Cyber Workforce',
		venue: 'AFCEA Cyber Workforce Summit 2.0',
		type: 'Panel Discussion',
		status: 'confirmed',
		notes: 'Panelist with Leonel Garciga, Jeffery Hurley, and Barry Tanner; moderator Mark Gorak.',
		link: 'https://www.afcea.org/events/cyber-workforce-summit/agenda',
	},
	{
		date: '2025-12-12',
		title: 'Morning Fireside Chat',
		venue: 'AFCEA NOVA Air Forces IT Day 2025',
		type: 'Fireside Chat',
		status: 'confirmed',
		notes: '8:15 AM - 9:00 AM; moderator AG Hatcher Jr.',
		link: 'https://afceanova.swoogo.com/AirForcesITDay2025/session/3647929/morning-fireside-chat',
	},
	{
		date: '2025-09-01',
		title: 'Driving Mission Readiness with AI: A Dispatch from DAFITC',
		venue: 'GovExec TV / DAFITC 2025',
		type: 'On-demand discussion / panel-style event',
		status: 'confirmed',
		notes: 'GovExec page says it is an episode from DAFITC 2025 and lists Hardiman as a speaker.',
		link: 'https://events.govexec.com/driving-mission-readiness-ai/',
	},
	{
		date: '2025-08-27',
		title: 'DAFITC 2025',
		venue: 'Department of the Air Force Information Technology & Cyberpower Conference',
		type: 'Conference participation',
		status: 'confirmed',
		notes:
			'DVIDS image caption places Hardiman at DAFITC 2025 in Montgomery, Alabama, on Aug. 27, 2025.',
		link: 'https://www.dvidshub.net/image/9289957/dafitc-2025',
	},
	{
		date: '2025-06-20',
		title:
			"Cloud Exchange 2025: Air Force's Keith Hardiman on reducing cloud complexity, introducing FinOps",
		venue: 'Federal News Network',
		type: 'Article / conference coverage',
		notes: 'Coverage of remarks on cloud complexity, governance, and FinOps at Cloud Exchange 2025.',
		link: 'https://federalnewsnetwork.com/cloud-computing/2025/06/cloud-exchange-2025-keith-hardiman-on-overhauling-air-forces-cloud-strategy/',
	},
	{
		date: '2025-06-20',
		title:
			"Federal Keynote: Air Force's Keith Hardiman on integrating cloud into enterprise IT management",
		venue: 'Federal News Network Cloud Exchange 2025',
		type: 'Federal Keynote',
		status: 'confirmed',
		notes: 'Scheduled 3:30 pm - 4:00 pm on the event page.',
		link: 'https://federalnewsnetwork.com/cme-event/cloud-computing/cloud-exchange-2025/',
	},
	{
		date: '2025-01-01',
		title: 'DAFITC Speaker',
		venue: 'Department of the Air Force Information Technology & Cyberpower Conference',
		type: 'Conference Speaker',
		status: 'confirmed',
		notes:
			'Speaker profile for DAFITC highlighting leadership of enterprise IT, governance, and cybersecurity resourcing.',
		link: 'https://www.dafitc.com/speakers/dr-keith-hardiman/',
	},
	{
		date: '2024-09-25',
		title: 'Navigating Supply Chain Challenges and Opportunities: A Dispatch Series from DAFITC',
		venue: 'GovExec TV / DAFITC 2024',
		type: 'On-demand discussion / panel-style event',
		status: 'confirmed',
		notes:
			"GovExec page says 'Tune in on September 25 at 2pm ET'; Hardiman listed as speaker.",
		link: 'https://events.govexec.com/navigating-supply-chain-challenges-and-opportunities-a-dispatch-series-from-dafitc/',
	},
	{
		date: '2023-08-10',
		title: 'Integrating for Mission Success',
		venue: 'Potomac Officers Club',
		type: 'Panel Discussion',
		status: 'confirmed',
		notes: 'Panelist alongside Schuyler Moore and LtCol Ronnie Synakowski; moderator Bob Ritchie.',
		link: 'https://www.potomacofficersclub.com/events/poc-integrating-for-mission-success-forum/',
	},
	{
		date: '2022-03-18',
		title: 'Dr. Hardiman Talks Mentoring',
		venue: 'Air Force Sustainment Center / DVIDS',
		type: 'Interview / Leadership Video',
		status: 'confirmed',
		notes: 'Official DVIDS video on mentoring and leadership; length 2:15.',
		link: 'https://www.dvidshub.net/video/835182/dr-hardiman-talks-mentoring',
	},
	{
		date: '2021-12-27',
		title: 'Promotion Ceremony in Honor of Dr. Keith Hardiman',
		venue: 'DVIDS / Administrative Assistant to the Secretary of the Air Force',
		type: 'Official Appearance / Briefing Video',
		status: 'confirmed',
		notes: 'Hosted by Anthony Reardon, SES; DVIDS category: Briefings; length 34:35.',
		link: 'https://www.dvidshub.net/video/827135/promotion-ceremony-honor-dr-keith-hardiman',
	},
];
