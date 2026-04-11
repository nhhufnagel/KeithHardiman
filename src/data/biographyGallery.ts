/**
 * Biography gallery: images tied to coverage and official releases.
 * Remote URLs are article/video Open Graph or DVIDS assets (hotlinked); replace with files under /public/images/gallery/ if a host blocks hotlinking.
 */
export type BiographyGalleryItem = {
	/** Image URL (https) or site path (/images/...) */
	src: string;
	alt: string;
	/** Short outlet or organization name */
	sourceLabel: string;
	/** Optional extra line (article title or context) */
	sourceDescription?: string;
	/** Link to the article, video, or image record (omit for local-only items) */
	sourceUrl?: string;
};

export const biographyGallery: BiographyGalleryItem[] = [
	{
		src: '/images/official-portrait.png',
		alt: 'Dr. Keith L. Hardiman official portrait with U.S. and Department of the Air Force flags',
		sourceLabel: 'Official portrait',
		sourceDescription: 'Department of the Air Force',
	},
	{
		src: 'https://defensescoop.com/wp-content/uploads/sites/8/2026/03/240416-F-AF000-3003-e1774886375254.jpeg',
		alt: 'Dr. Keith Hardiman in uniform for DefenseScoop appointment coverage',
		sourceLabel: 'DefenseScoop',
		sourceDescription: 'Keith Hardiman appointed deputy CIO for Air Force, Space Force (March 30, 2026)',
		sourceUrl: 'https://defensescoop.com/2026/03/30/air-force-cio-keith-hardiman/',
	},
	{
		src: 'https://d1ldvf68ux039x.cloudfront.net/thumbs/photos/2509/9289957/1000w_q95.jpg',
		alt: 'Dr. Keith Hardiman at DAFITC 2025',
		sourceLabel: 'DVIDS',
		sourceDescription: 'DAFITC 2025 — Montgomery, Alabama (Aug. 27, 2025)',
		sourceUrl: 'https://www.dvidshub.net/image/9289957/dafitc-2025',
	},
	{
		src: 'https://www.afcea.org/sites/default/files/styles/medium/public/2026-03/CIOPanel_workforce26.jpg?itok=3vKWfi28',
		alt: 'Cyber workforce panel discussion at AFCEA Cyber Workforce Summit 2.0',
		sourceLabel: 'AFCEA SIGNAL',
		sourceDescription: 'DoD CIO office and enterprise cyber talent coverage (March 2026)',
		sourceUrl:
			'https://www.afcea.org/signal-media/cyber-edge/dow-cio-office-promises-enterprise-wide-cyber-talent-management-system',
	},
	{
		src: 'https://d1ldvf68ux039x.cloudfront.net/thumbs/frames/video/2203/835182/DOD_108866692.0000017/1000w_q95.jpg',
		alt: 'Dr. Keith Hardiman speaking about mentoring',
		sourceLabel: 'DVIDS',
		sourceDescription: 'Dr. Hardiman Talks Mentoring — Air Force Sustainment Center',
		sourceUrl: 'https://www.dvidshub.net/video/835182/dr-hardiman-talks-mentoring',
	},
	{
		src: 'https://d1ldvf68ux039x.cloudfront.net/thumbs/frames/video/2112/827135/DOD_108747054.0000001/1000w_q95.jpg',
		alt: 'Promotion ceremony in honor of Dr. Keith Hardiman',
		sourceLabel: 'DVIDS',
		sourceDescription: 'Promotion ceremony — Administrative Assistant to the Secretary of the Air Force',
		sourceUrl: 'https://www.dvidshub.net/video/827135/promotion-ceremony-honor-dr-keith-hardiman',
	},
];
