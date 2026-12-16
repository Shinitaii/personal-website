import { getVisibleProjects } from '$lib/data/projects';
import { getVisibleExperiences } from '$lib/data/experience';

export const prerender = true;

const SITE_URL = 'https://rgviloria.vercel.app';

export function GET() {
	const lastmod = new Date().toISOString().split('T')[0];
	const urls = [
		{ loc: `${SITE_URL}/`, lastmod },
		...getVisibleProjects()
			.filter((project) => project.hasCaseStudy === true && !project.noindex)
			.map((project) => ({
				loc: `${SITE_URL}/projects/${project.slug}`,
				lastmod
			})),
		...getVisibleExperiences()
			.filter((experience) => experience.hasCaseStudy === true && !experience.noindex)
			.map((experience) => ({
				loc: `${SITE_URL}/experience/${experience.slug}`,
				lastmod
			}))
	];

	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `\t<url>\n\t\t<loc>${url.loc}</loc>\n\t\t<lastmod>${url.lastmod}</lastmod>\n\t</url>`).join('\n')}
</urlset>
`;

	return new Response(body, {
		headers: { 'Content-Type': 'application/xml' }
	});
}
