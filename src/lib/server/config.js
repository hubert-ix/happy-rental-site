// Search criteria and the search area. Edit these to change what counts as a match.

export const CRITERIA = {
	minBedrooms: 3,
	maxPrice: 3500,
	minParking: 2,
	// Anything cheaper is almost always a basement, a single room, or a misread price
	minPrice: 2500,
	// Units whose address/type mention these words are rejected outright
	excludeUnitKeywords: [
		'basement', 'lower', 'bsmt', 'room for rent', 'shared',
		'commercial', 'office', 'retail', 'storefront', 'warehouse', 'parking space'
	]
};

/**
 * Search area: Steeles (north), Eglinton (south), Bathurst (west), Victoria Park (east).
 * [lng, lat] pairs at the major intersections along those roads.
 * Yonge & Steeles and Victoria Park & Steeles come from mapped points at those corners; the
 * other Steeles points follow the line between them and are approximate, as are the Eglinton
 * and Bathurst ones. Paste AREA_GEOJSON into https://geojson.io to check or redraw.
 */
export const AREA_POLYGON = [
	// North edge: Steeles (the Toronto city limit), placed ~50 m north of the road's centre line
	// so homes facing Steeles from the south side count, while Vaughan/Markham north of it don't.
	[-79.4475, 43.7937], // Bathurst & Steeles
	[-79.4204, 43.7988], // Yonge & Steeles
	[-79.394, 43.8042], // Bayview & Steeles
	[-79.375, 43.8081], // Leslie & Steeles
	[-79.358, 43.8116], // Don Mills & Steeles
	[-79.3409, 43.8151], // Victoria Park & Steeles
	// East edge: Victoria Park
	[-79.3315, 43.7962], // Victoria Park & Finch
	[-79.3238, 43.7755], // Victoria Park & Sheppard
	[-79.3025, 43.7255], // Victoria Park & Eglinton
	// South edge: Eglinton
	[-79.337, 43.72], // Eglinton at the DVP
	[-79.36, 43.7155], // Leslie & Eglinton
	[-79.377, 43.7115], // Bayview & Eglinton
	[-79.3985, 43.7066], // Yonge & Eglinton
	[-79.4265, 43.7], // Bathurst & Eglinton
	// West edge: Bathurst
	[-79.444, 43.775], // Bathurst & Finch
	[-79.4475, 43.7937] // close the ring
];

export const AREA_GEOJSON = {
	type: 'Feature',
	properties: { name: 'Steeles–Eglinton / Bathurst–Victoria Park' },
	geometry: { type: 'Polygon', coordinates: [AREA_POLYGON] }
};
